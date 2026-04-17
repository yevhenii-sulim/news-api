export declare class ApiUkrNewsArticle {
  link: string;
  title: string;
  contentSnippet: string;
  pubDate: string;
}
export declare class UkrNewsApiResponse {
  items: ApiUkrNewsArticle[];
  link: string;
  title: string;
  image: {
    url: string;
    title: string;
    link: string;
  };
}
export type UkrNewsResponseI = {
  id: string;
  link: string;
  title: string;
  pub_date: Date;
  category: string;
  source_name: string | null;
  source_icon: string | null;
  source_url: string | null;
};
export declare class UkrNewsTotalResI {
  total: number;
  data: UkrNewsResponseI[];
}
