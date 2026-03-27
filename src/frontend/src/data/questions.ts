export interface Question {
  id: number;
  text: string;
  options: { letter: string; text: string }[];
  answer: string;
}

export const questions: Question[] = [
  {
    id: 1,
    text: "Длина прямоугольника на 8 см больше его ширины. Найдите стороны прямоугольника, если его площадь равна 65 см².",
    options: [
      { letter: "A", text: "12 см и 4 см" },
      { letter: "B", text: "20,5 см и 8 см" },
      { letter: "C", text: "13 см и 5 см" },
      { letter: "D", text: "24,5 см и 4,2 см" },
      { letter: "E", text: "14 см и 16 см" },
    ],
    answer: "C",
  },
  {
    id: 2,
    text: "Периметр ромба равен 40 см, а радиус вписанной окружности 4 см. Определите синус острого угла.",
    options: [
      { letter: "A", text: "0,5" },
      { letter: "B", text: "0,8" },
      { letter: "C", text: "0,75" },
      { letter: "D", text: "0,6" },
      { letter: "E", text: "0,65" },
    ],
    answer: "B",
  },
  {
    id: 3,
    text: "Стороны параллелограмма 4 см и 6 см, а угол между ними 30°. Найдите площадь параллелограмма.",
    options: [
      { letter: "A", text: "11 см²" },
      { letter: "B", text: "18 см²" },
      { letter: "C", text: "7 см²" },
      { letter: "D", text: "12 см²" },
      { letter: "E", text: "9 см²" },
    ],
    answer: "D",
  },
  {
    id: 4,
    text: "Сторона ромба равна 17 см, а одна из диагоналей 16 см. Найдите вторую диагональ.",
    options: [
      { letter: "A", text: "15 см" },
      { letter: "B", text: "√545 см" },
      { letter: "C", text: "√295 см" },
      { letter: "D", text: "30 см" },
      { letter: "E", text: "√33 см" },
    ],
    answer: "D",
  },
  {
    id: 5,
    text: "Периметр параллелограмма равен 24 см. Найдите стороны параллелограмма, если разность смежных сторон составляет 3 см.",
    options: [
      { letter: "A", text: "6,5 см и 3,5 см" },
      { letter: "B", text: "10,5 см и 13,5 см" },
      { letter: "C", text: "4,5 см и 7,5 см" },
      { letter: "D", text: "9 см и 3 см" },
      { letter: "E", text: "11 см и 8 см" },
    ],
    answer: "C",
  },
  {
    id: 6,
    text: "Чему равна площадь прямоугольника, если его диагональ 6 см образует со стороной угол 60°?",
    options: [
      { letter: "A", text: "18 см²" },
      { letter: "B", text: "18√3 см²" },
      { letter: "C", text: "27√3 см²" },
      { letter: "D", text: "9√3 см²" },
      { letter: "E", text: "81 см²" },
    ],
    answer: "D",
  },
  {
    id: 7,
    text: "Длина прямоугольника 15 дм, площадь 90 дм². Сколько процентов составляет ширина от длины?",
    options: [
      { letter: "A", text: "25%" },
      { letter: "B", text: "9%" },
      { letter: "C", text: "40%" },
      { letter: "D", text: "20%" },
      { letter: "E", text: "30%" },
    ],
    answer: "C",
  },
  {
    id: 8,
    text: "Диагональ куба равна 8√3 см. Найдите площадь полной поверхности куба.",
    options: [
      { letter: "A", text: "384 см²" },
      { letter: "B", text: "400 см²" },
      { letter: "C", text: "344 см²" },
      { letter: "D", text: "364 см²" },
      { letter: "E", text: "380 см²" },
    ],
    answer: "A",
  },
  {
    id: 9,
    text: "Найдите отношение площади ромба со стороной a и острым углом α к площади квадрата со стороной, равной диаметру вписанного в ромб круга.",
    options: [
      { letter: "A", text: "1 : sin α" },
      { letter: "B", text: "1 : sin(α/2)" },
      { letter: "C", text: "sin α : 1" },
      { letter: "D", text: "2sin α : 3" },
      { letter: "E", text: "1 : 2sin α" },
    ],
    answer: "A",
  },
];
