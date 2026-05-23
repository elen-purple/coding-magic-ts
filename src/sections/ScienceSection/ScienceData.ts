interface Scientist {
  id: number;
  name: string;
  birth: number;
  death: number;
}

export const scientists: Scientist[] = [
  {
    id: 1,
    name: "Albert Einstein",
    birth: 1879,
    death: 1955,
  },
  {
    id: 2,
    name: "Isaac Newton",
    birth: 1643,
    death: 1727,
  },
  {
    id: 3,
    name: "Galileo Galilei",
    birth: 1564,
    death: 1642,
  },
  {
    id: 4,
    name: "Marie Curie",
    birth: 1867,
    death: 1934,
  },
  {
    id: 5,
    name: "Johannes Kepler",
    birth: 1571,
    death: 1630,
  },
  {
    id: 6,
    name: "Nicolaus Copernicus",
    birth: 1473,
    death: 1543,
  },
  {
    id: 7,
    name: "Max Planck",
    birth: 1858,
    death: 1947,
  },
  {
    id: 8,
    name: "Katherine Blodgett",
    birth: 1898,
    death: 1979,
  },
  {
    id: 9,
    name: "Ada Lovelace",
    birth: 1815,
    death: 1852,
  },
  {
    id: 10,
    name: "Sarah E. Goode",
    birth: 1855,
    death: 1905,
  },
  {
    id: 11,
    name: "Lise Meitner",
    birth: 1878,
    death: 1968,
  },
  {
    id: 12,
    name: "Hanna Hammarström",
    birth: 1829,
    death: 1909,
  },
];

interface Button {
  text: string;
  action:
    | "born19"
    | "sortAlpabet"
    | "sortAmountYears"
    | "theYoungest"
    | "einshteinYear"
    | "sSurnames"
    | "aNames"
    | "theOldestYoungest"
    | "theSameLetters";
}

export const buttons: Button[] = [
  {
    text: "Які вчені народилися в 19 ст.",
    action: "born19",
  },
  {
    text: "Відсортувати вчених за алфавітом",
    action: "sortAlpabet",
  },
  {
    text: "Відсортувати вчених за кількістю прожитих років",
    action: "sortAmountYears",
  },
  {
    text: "Знайти вченого, який народився найпізніше",
    action: "theYoungest",
  },
  {
    text: "Знайти рік народження Albert Einshtein",
    action: "einshteinYear",
  },
  {
    text: "Знайти вчених, прізвища яких починаються на на літеру “С” ",
    action: "sSurnames",
  },
  {
    text: "Видалити всіх вчених, ім’я яких починається на “А”",
    action: "aNames",
  },
  {
    text: "Знайти вченого, який прожив найдовше і вченого, який прожив найменше",
    action: "theOldestYoungest",
  },
  {
    text: "Знайти вчених, в яких співпадають перші літери імені і прізвища",
    action: "theSameLetters",
  },
];
