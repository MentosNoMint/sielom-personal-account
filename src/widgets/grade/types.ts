export type PeriodsResponse = {
  error?: string;
  data: {
    "Наименование": string;
    "Код": string;
    "Текущий": boolean;
  }[];
};

export type PerformanceResponse = {
  error?: string;
  data: {
    "Дисциплина": string;
    "Оценка": {
      "Оценка": string;
      "Дата": number;
      "Явка": boolean;
      "Опоздание": boolean;
      "Цвет": string;
    }[];
    "СреднийБалл": number;
  }[];
};

export type CreditBookResponse = {
  error?: string;
  data: {
    "Дисциплина": string;
    "ВидКонтроля": string;
    "Оценка": string;
    "Дата": number;
    "Преподаватель": string;
    "Цвет": string;
    "Зачтено": boolean;
    "Часы"?: string;
  }[];
};
