
export class IBrand {
  name: string;
}

export class ICategory {
  name: string;
  attributes: IAttributeValue[];
}

export class IAttributeValue {
  name: string;
  values: string[];
}



