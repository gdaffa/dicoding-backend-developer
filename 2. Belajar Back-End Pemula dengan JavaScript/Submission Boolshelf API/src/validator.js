import { required, lessOrEqual, number, boolean } from "./rules.js";

// =============================================================================

/**
 * Validator to validate `inputs` with defined rule.
 */
class Validator {
   #validators = {
      'required'    : required,
      'number'      : number,
      'boolean'     : boolean,
      'lessOrEqual' : lessOrEqual,
   };

   message = '';

   /**
    * @param {{[x: string]: (string | {rule: string, message: string})[]}} ruleset 
    */
   constructor(ruleset)
   {
      this.ruleset = ruleset;
   }

   /**
    * Validate the `inputs` with defined rule in class initialization. Return
    * `true` when all rules have been validated, otherwise return `false`.
    *
    * @param {{[x: string]: any}} inputs
    */
   validate(inputs)
   {
      for (let inputName in this.ruleset) {
         let rules      = this.ruleset[inputName];
         let inputValue = inputs[inputName];

         // the data is like `{x: [rule, rule]}`
         for (let rule of rules) {
            let message = '';
            if (typeof rule == 'object') {
               ({rule, message} = rule);
            }

            let [validator, params] = rule.split('=>');

            if (params) {
               params = params
                  .split(',')
                  .map(param => param[0] == '$' ? inputs[param.slice(1)] : param);
            }

            // validate
            let result = this.#validators[validator](inputValue, params);
            if (!result) {
               this.message = message || `${inputName}: ${validator} failed`;
               return false;
            }
         }
      }

      this.message = 'success';
      return true;
   }
}

// =============================================================================

export default Validator