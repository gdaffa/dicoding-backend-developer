function required(value) {
   if (typeof value == 'boolean') {
      return true;
   }
   return value != null && value != undefined && value !== '';
}

function number(value) {
   if (value === null) {
      return true;
   }
   return !Number.isNaN(Number(value));
}

function boolean(value) {
   return typeof value == 'boolean';
}

function lessOrEqual(value, params) {
   let [param] = params;
   return Number(value) <= Number(param);
}

// =============================================================================

export {
   required,
   number,
   boolean,
   lessOrEqual,
};