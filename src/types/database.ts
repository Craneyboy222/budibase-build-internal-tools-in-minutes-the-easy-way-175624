export type QueryResult<T> = {
  rows: T[];
  rowCount: number;
};

export type TransactionQuery = {
  text: string;
  params?: any[];
};
