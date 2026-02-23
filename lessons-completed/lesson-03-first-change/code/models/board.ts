export interface Board {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export type CreateBoardInput = {
  name: string;
  description?: string;
};
