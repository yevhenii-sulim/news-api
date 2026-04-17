export type AiCategory =
  | 'top'
  | 'war'
  | 'politics'
  | 'business'
  | 'technology'
  | 'sports'
  | 'world';
export interface GetNewsI {
  query: {
    [key: string]: string;
  };
  category: string;
  page: string;
}
export type UkrNewsReturningType = {
  id: string;
  title: string;
  description: string;
};
export type WorldNewsReturningType = {
  id: string;
  title: string;
  description: string;
  category: string;
};
