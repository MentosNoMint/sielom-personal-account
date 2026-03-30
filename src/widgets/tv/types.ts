export type TvMessage = {
  _id: string;
  message: string;
  author: string;
  group: string;
  currentPosition: boolean;
  checked: boolean;
  ostentatiousMessages?: boolean;
}

export type CreateTvMessage = {
  message: string;
  author: string;
  group: string;
}
