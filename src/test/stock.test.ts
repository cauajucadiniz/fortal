import { describe, it, expect } from "vitest";
import { vehicles, soldVehicles, getVehicleGallery } from "@/data/vehicles";
import { applyFilters, getBodyStyle, getPriceNumber } from "@/lib/vehicleFilters";

describe("Vehicle Stock Management", () => {
  it("should mark sold vehicles as sold and exclude them from active inventory", () => {
    const activeIds = vehicles.map((v) => v.id);
    const soldIds = soldVehicles.map((v) => v.id);

    const retiredIds = [
      "corolla-xei-20-flex-2021-2022",
      "tcross-comfortline-2026",
      "gol-g7-2023",
      "gol-trendline-10-2017",
      "jimny-sport-2016",
      "onix-ltz-2018",
      "argo-drive-2025",
      "polo-10-track-2025",
      "corolla-seg-2009",
      "civic-lxr-2014",
      "honda-fit-ex-2016",
      "compass-longitude-2020",
      "onix-joy-2020",
      "spin-lt-18-2013",
      "spin-activ-2020",
      "bmw-320i-gp-sport-2022",
      "grand-vitara-2012",
      "hilux-sw4-srx-2018",
      "kicks-sv-2019",
      "hb20-comfort-2015-vermelho",
      "versa-sv-2019",
      "onix-joy-2020-branco",
      "kicks-advance-2022",
      "kwid-zen-2026",
      "onix-joy-black-2021",
    ];

    for (const id of retiredIds) {
      expect(activeIds).not.toContain(id);
      expect(soldIds).toContain(id);
    }

    const kwid2026 = soldVehicles.find((v) => v.id === "kwid-zen-2026");
    expect(kwid2026?.description).toBeUndefined();
  });

  it("should have Fiat Siena EL 2014, Fiat Mobi Trekking 2021, Saveiro Cross 2023, Honda HR-V 2016, Fox Highline 2016, Grand Vitara 2014, T-Cross Highline 2021, Grand Vitara 2016, ASX 2016, Gol 2017 black, and HB20 Comfort 2016 active", () => {
    const activeIds = vehicles.map((v) => v.id);
    const soldIds = soldVehicles.map((v) => v.id);

    expect(activeIds).toContain("fiat-siena-el-2014");
    expect(activeIds).toContain("fiat-mobi-trekking-2021");
    expect(activeIds).toContain("saveiro-cross-2023");
    expect(activeIds).toContain("honda-hr-v-2016");
    expect(activeIds).toContain("fox-highline-2016");
    expect(activeIds).toContain("grand-vitara-2014");
    expect(activeIds).toContain("t-cross-highline-2021");
    expect(activeIds).toContain("grand-vitara-2016");
    expect(activeIds).toContain("mitsubishi-asx-2016");
    expect(activeIds).toContain("gol-trendline-2017-black");
    expect(soldIds).not.toContain("gol-trendline-2017-black");
    expect(activeIds).toContain("hb20-comfort-2016");

    const siena2014 = vehicles.find((v) => v.id === "fiat-siena-el-2014");
    expect(siena2014?.brand).toBe("Fiat");
    expect(siena2014?.model).toBe("Siena EL 1.4");
    expect(siena2014?.price).toBe("R$ 42.900,00");
    expect(siena2014?.year).toBe("2014");
    expect(siena2014?.km).toBe("102.000");
    expect(siena2014?.transmission).toBe("Manual");
    expect(siena2014?.engine).toBe("1.4");
    expect(siena2014?.color).toBe("Branco");
    expect(siena2014?.whatsapp).toBe("5585998308911");
    expect(getVehicleGallery(siena2014!).length).toBe(8);

    const mobi2021 = vehicles.find((v) => v.id === "fiat-mobi-trekking-2021");
    expect(mobi2021?.brand).toBe("Fiat");
    expect(mobi2021?.model).toBe("Mobi Trekking 1.0");
    expect(mobi2021?.price).toBe("R$ 49.900,00");
    expect(mobi2021?.year).toBe("2021");
    expect(mobi2021?.km).toBe("70.000");
    expect(mobi2021?.transmission).toBe("Manual");
    expect(mobi2021?.engine).toBe("1.0");
    expect(mobi2021?.color).toBe("Branco");
    expect(mobi2021?.whatsapp).toBe("5585999885601");
    expect(getVehicleGallery(mobi2021!).length).toBe(6);

    const saveiro2023 = vehicles.find((v) => v.id === "saveiro-cross-2023");
    expect(saveiro2023?.brand).toBe("Volkswagen");
    expect(saveiro2023?.model).toBe("Saveiro Cross 1.6 Cabine Dupla");
    expect(saveiro2023?.price).toBe("R$ 94.900,00");
    expect(saveiro2023?.year).toBe("2023");
    expect(saveiro2023?.km).toBe("60.000");
    expect(saveiro2023?.transmission).toBe("Manual");
    expect(saveiro2023?.engine).toBe("1.6");
    expect(saveiro2023?.color).toBe("Branco");
    expect(saveiro2023?.whatsapp).toBe("5585998308911");
    expect(getVehicleGallery(saveiro2023!).length).toBe(8);

    const hrv2016 = vehicles.find((v) => v.id === "honda-hr-v-2016");
    expect(hrv2016?.brand).toBe("Honda");
    expect(hrv2016?.model).toBe("HR-V LX 1.8 Flex Aut.");
    expect(hrv2016?.price).toBe("R$ 83.900,00");
    expect(hrv2016?.oldPrice).toBeUndefined();
    expect(hrv2016?.year).toBe("2016");
    expect(hrv2016?.km).toBe("95.000");
    expect(hrv2016?.transmission).toBe("Automático");
    expect(hrv2016?.engine).toBe("1.8 Flex");
    expect(hrv2016?.color).toBe("Vinho");
    expect(hrv2016?.whatsapp).toBe("5585998308911");
    expect(getVehicleGallery(hrv2016!).length).toBe(6);

    const fox2016 = vehicles.find((v) => v.id === "fox-highline-2016");
    expect(fox2016?.price).toBe("R$ 51.900,00");
    expect(fox2016?.year).toBe("2016");
    expect(fox2016?.km).toBe("112.000");
    expect(fox2016?.transmission).toBe("Manual");
    expect(fox2016?.engine).toBe("1.6 Flex MSI");
    expect(fox2016?.color).toBe("Prata");
    expect(fox2016?.whatsapp).toBe("5585998308911");
    expect(getVehicleGallery(fox2016!).length).toBe(7);

    const vitara2014 = vehicles.find((v) => v.id === "grand-vitara-2014");
    expect(vitara2014?.price).toBe("R$ 69.900,00");
    expect(vitara2014?.year).toBe("2014");
    expect(vitara2014?.km).toBeUndefined();
    expect(vitara2014?.color).toBe("Branco");
    expect(vitara2014?.traction).toBe("4x4");
    expect(vitara2014?.whatsapp).toBe("5585999885601");
    expect(getVehicleGallery(vitara2014!).length).toBe(5);

    const asx2016 = vehicles.find((v) => v.id === "mitsubishi-asx-2016");
    expect(asx2016?.price).toBe("R$ 77.900,00");

    const tcross = vehicles.find((v) => v.id === "t-cross-highline-2021");
    expect(tcross?.price).toBe("R$ 100.900,00");
    expect(getVehicleGallery(tcross!).length).toBe(9);

    const vitara2016 = vehicles.find((v) => v.id === "grand-vitara-2016");
    expect(vitara2016?.price).toBe("R$ 79.900,00");
    expect(getVehicleGallery(vitara2016!).length).toBe(5);

    const golBlack = vehicles.find((v) => v.id === "gol-trendline-2017-black");
    expect(golBlack?.year).toBe("2017");
    expect(golBlack?.price).toBe("R$ 49.900,00");
    expect(fox2016?.whatsapp).toBe(golBlack?.whatsapp);
    expect(hrv2016?.whatsapp).toBe(golBlack?.whatsapp);

    const hb20Comfort = vehicles.find((v) => v.id === "hb20-comfort-2016");
    expect(hb20Comfort?.price).toBe("R$ 48.900,00");

    const corollaHybrid = vehicles.find((v) => v.id === "corolla-hybrid-2020");
    expect(corollaHybrid?.price).toBe("R$ 120.999,99");
    expect(corollaHybrid?.oldPrice).toBe("R$ 129.900,00");
    expect(getPriceNumber(corollaHybrid!)).toBe(120999.99);
    expect(corollaHybrid?.description).toBe(
      "Promoção de Natal válida até 24/12: de R$ 129.900,00 por R$ 120.999,99. Vale à vista, na troca, financiado ou no cartão."
    );
  });

  it("should categorize active vehicles properly", () => {
    const siena2014 = vehicles.find((v) => v.id === "fiat-siena-el-2014");
    const mobi2021 = vehicles.find((v) => v.id === "fiat-mobi-trekking-2021");
    const saveiro2023 = vehicles.find((v) => v.id === "saveiro-cross-2023");
    const corollaHybrid = vehicles.find((v) => v.id === "corolla-hybrid-2020");
    const tcross = vehicles.find((v) => v.id === "t-cross-highline-2021");
    const hb20 = vehicles.find((v) => v.id === "hb20-comfort-2016");
    const golBlack = vehicles.find((v) => v.id === "gol-trendline-2017-black");

    expect(getBodyStyle(siena2014!)).toBe("Sedã");
    expect(getBodyStyle(mobi2021!)).toBe("Hatch");
    expect(getBodyStyle(saveiro2023!)).toBe("Picape");
    expect(getBodyStyle(corollaHybrid!)).toBe("Sedã");
    expect(getBodyStyle(tcross!)).toBe("SUV");
    expect(getBodyStyle(hb20!)).toBe("Hatch");
    expect(getBodyStyle(golBlack!)).toBe("Hatch");
  });

  it("should show active vehicles when filtering without constraints", () => {
    const initialFilters = {
      query: "",
      brands: [],
      bodyStyles: [],
      priceMin: 30000,
      priceMax: 500000,
      yearMin: 2010,
      yearMax: 2030,
      transmission: "Todos",
      kmMax: 300000,
      fuels: [],
    };

    const filtered = applyFilters(vehicles, initialFilters);
    const ids = filtered.map((v) => v.id);
    expect(ids).toContain("fiat-siena-el-2014");
    expect(ids).toContain("fiat-mobi-trekking-2021");
    expect(ids).toContain("saveiro-cross-2023");
    expect(ids).toContain("honda-hr-v-2016");
    expect(ids).toContain("fox-highline-2016");
    expect(ids).toContain("grand-vitara-2014");
    expect(ids).toContain("t-cross-highline-2021");
    expect(ids).toContain("grand-vitara-2016");
    expect(ids).toContain("mitsubishi-asx-2016");
    expect(ids).toContain("gol-trendline-2017-black");
    expect(ids).toContain("hb20-comfort-2016");
    expect(ids).not.toContain("onix-joy-black-2021");
    expect(ids).not.toContain("kwid-zen-2026");
    expect(ids).not.toContain("kicks-advance-2022");
    expect(ids).not.toContain("onix-joy-2020-branco");
    expect(ids).not.toContain("versa-sv-2019");
    expect(ids).not.toContain("kicks-sv-2019");
    expect(ids).not.toContain("hb20-comfort-2015-vermelho");
    expect(ids).not.toContain("grand-vitara-2012");
    expect(ids).not.toContain("hilux-sw4-srx-2018");
    expect(ids).not.toContain("bmw-320i-gp-sport-2022");
    expect(ids).not.toContain("onix-joy-2020");
  });
});
