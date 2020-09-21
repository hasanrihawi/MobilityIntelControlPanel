export class WatchList {
  referenceId: string;
  editions: WatchListItem[];
}

export class WatchListItem {
  referenceId: string;
  name: string;
  open: string;
  close: string;
  highest: string;
  lowest: string;
  currentAverage: string;
  ratio: string;
  brandName: string;
  categoryName: string;
  attributes: string[];
  isExistInWatchChart: boolean;
}
