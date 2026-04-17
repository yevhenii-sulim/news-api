export class ApiWorldNewsArticle {
  date?: string;
  title?: string;
  content?: string;
  link?: string;
  isoDate?: string;
}

export class WorldNewsApiResponse {
  results: ApiWorldNewsArticle[];
}

export type WorldNewsResponse = {
  id: string;
  link: string;
  title: string;
  pub_date: Date;
  category: string;
};

export class WorldNewsTotalResI {
  total: number;
  data: WorldNewsResponse[];
}
