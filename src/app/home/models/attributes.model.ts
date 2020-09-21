import { Observable } from 'rxjs';

export class IAttribute {
  name: string;
}

export class INamedAttribute {
  name: string;
  attributes: IAttributeValue[];
}

export class IAttributeValue {
  name: string;
  values: string[];
}

export class ICatigoryDependencies {
  name: string;
  values: string[];
}

export class IDependencyItem {
  name: string;
  items: Observable<string[]>;
}

export class IFilterSelected {
  term: string;
  selectedItems: Set<string>;
}
