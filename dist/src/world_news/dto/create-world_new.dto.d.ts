export declare class ApiWorldNewsArticle {
  date?: string;
  title?: string;
  content?: string;
  link?: string;
  isoDate?: string;
}
export declare class WorldNewsApiResponse {
  results: ApiWorldNewsArticle[];
}
export type WorldNewsResponse = {
  id: string;
  link: string;
  title: string;
  pub_date: Date;
  category: string;
};
export declare class WorldNewsTotalResI {
  total: number;
  data: WorldNewsResponse[];
}
