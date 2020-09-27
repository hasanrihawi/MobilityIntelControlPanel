
export class IBrand {
  name: string;
}

export class ICategory {
  referenceId:string;
  name: string;
  attributes: IAttributeValue[];
}

export class IAttributeValue {
  name: string;
  values: string[];
  isEditionAttribute: boolean;
}


export class ISelectedItem {
  name: string;
  value: string;
}



