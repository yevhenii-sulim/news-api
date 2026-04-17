export class ApiUkrNewsArticle {
  link: string;
  title: string;
  contentSnippet: string;
  pubDate: string;
}

export class UkrNewsApiResponse {
  items: ApiUkrNewsArticle[];
  link: string;
  title: string;
  image: {
    url: string; //img
    title: string; //sourceTitle
    link: string; // sourceURL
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

export class UkrNewsTotalResI {
  total: number;
  data: UkrNewsResponseI[];
}
