// Çocuk ve Ergen Ruh Sağlığı ve Hastalıkları (ÇRS) asistan eğitimi için
// odaklanmış rehberli turlar: DEHB, atipik antipsikotikler, SSRI ve CSTC/tik devreleri.

import { createTour } from "../tour.js";

const { t, tHtml } = window.__I18N__;

export const CRS_TOUR_DEFS = {
  adhd: [
    { kind: "drug", id: "methylphenidate_dl", key: "crs.adhd.1" },
    { kind: "drug", id: "atomoxetine", key: "crs.adhd.2" },
    { kind: "drug", id: "guanfacine", key: "crs.adhd.3" },
    { kind: "target", id: "alpha2a", key: "crs.adhd.4" },
  ],
  ap: [
    { kind: "drug", id: "risperidone", key: "crs.ap.1" },
    { kind: "target", id: "d2", key: "crs.ap.2" },
    { kind: "drug", id: "aripiprazole", key: "crs.ap.3" },
    { kind: "target", id: "h1", key: "crs.ap.4" },
  ],
  ssri: [
    { kind: "drug", id: "fluoxetine", key: "crs.ssri.1" },
    { kind: "target", id: "sert", key: "crs.ssri.2" },
    { kind: "drug", id: "sertraline", key: "crs.ssri.3" },
    { kind: "target", id: "sigma1", key: "crs.ssri.4" },
  ],
  cstc: [
    { kind: "circuit", id: "bg_direct", key: "crs.cstc.1" },
    { kind: "circuit", id: "bg_indirect", key: "crs.cstc.2" },
    { kind: "circuit", id: "nigrostriatal", key: "crs.cstc.3" },
    { kind: "drug", id: "clonidine", key: "crs.cstc.4" },
  ],
};

/**
 * ÇRS asistan eğitimi turlarını oluşturur ve yönetir.
 * Tek bir `createTour` örneğini paylaşarak DOM'da mükerrer katman birikmesini önler.
 */
export function createCrsTours({
  data, focus, focusCircuit, focusDrug, focusTarget, selection, tabs,
}) {
  const findDrug = (id) =>
    data.drugById?.get(id) || (data.drugs || []).find((d) => d.id === id) || null;
  const findTarget = (id) =>
    (data.targets || []).find((tgt) => tgt.id === id) || null;
  const findCircuit = (id) =>
    (data.circuits || []).find((c) => c.id === id) || null;

  const resetView = () => {
    tabs.closeAll();
    selection.clear();
    focus.recenter();
  };

  const stepFocus = (fn) => () => {
    tabs.closeAll();
    selection.clear();
    fn();
  };

  const buildSteps = (tourId) => {
    const defs = CRS_TOUR_DEFS[tourId] || [];
    return defs.map((spec) => ({
      title: t(`${spec.key}.title`),
      body: tHtml(`${spec.key}.body`),
      dim: false,
      placement: "brain",
      before: stepFocus(() => {
        if (spec.kind === "drug") {
          const drug = findDrug(spec.id);
          if (drug) focusDrug(drug, { frame: true });
        } else if (spec.kind === "target") {
          const tgt = findTarget(spec.id);
          if (tgt) focusTarget(tgt, { frame: true });
        } else if (spec.kind === "circuit") {
          const circuit = findCircuit(spec.id);
          if (circuit) focusCircuit(circuit, { frame: true });
        }
      }),
    }));
  };

  const steps = [];
  const crsTour = createTour({
    steps,
    labels: {
      next: t("tour.next"),
      back: t("tour.back"),
      done: t("tour.done"),
      skip: t("tour.skip"),
      aria: t("tour.aria"),
      scrollHint: t("tour.scrollHint"),
      step: (n, total) => t("tour.step", { n, total }),
    },
    onEnd: resetView,
  });

  function start(id) {
    if (!CRS_TOUR_DEFS[id]) return;
    if (crsTour.active) crsTour.stop("switched");
    steps.splice(0, steps.length, ...buildSteps(id));
    crsTour.start();
  }

  function stopAll() {
    if (crsTour.active) crsTour.stop("cancelled");
  }

  return { start, stopAll };
}
