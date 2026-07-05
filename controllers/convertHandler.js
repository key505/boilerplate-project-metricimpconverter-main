function ConvertHandler() {

  
  this.getNum = function(input) {
    let numPart = input.match(/[^a-zA-Z]+/);
    numPart = numPart ? numPart[0] : '';

    
    if (numPart === '') return 1;

    
    if ((numPart.match(/\//g) || []).length > 1) return 'invalid number';

    let result;
    if (numPart.includes('/')) {
      let parts = numPart.split('/');
      result = parseFloat(parts[0]) / parseFloat(parts[1]);
    } else {
      result = parseFloat(numPart);
    }

    if (isNaN(result)) return 'invalid number';
    return result;
  };

  
  this.getUnit = function(input) {
    let unitPart = input.match(/[a-zA-Z]+$/);
    unitPart = unitPart ? unitPart[0].toLowerCase() : '';

    const validUnits = ['gal', 'l', 'mi', 'km', 'lbs', 'kg'];

    if (!validUnits.includes(unitPart)) return 'invalid unit';

    
    return unitPart === 'l' ? 'L' : unitPart;
  };

  
  this.getReturnUnit = function(initUnit) {
    const unitMap = {
      gal: 'L',
      l: 'gal',
      mi: 'km',
      km: 'mi',
      lbs: 'kg',
      kg: 'lbs'
    };
    return unitMap[initUnit.toLowerCase()];
  };

  
  this.spellOutUnit = function(unit) {
    const spellings = {
      gal: 'gallons',
      l: 'liters',
      mi: 'miles',
      km: 'kilometers',
      lbs: 'pounds',
      kg: 'kilograms'
    };
    return spellings[unit.toLowerCase()];
  };

  
  this.convert = function(initNum, initUnit) {
    const galToL = 3.78541;
    const lbsToKg = 0.453592;
    const miToKm = 1.60934;
    let result;

    switch (initUnit.toLowerCase()) {
      case 'gal':
        result = initNum * galToL;
        break;
      case 'l':
        result = initNum / galToL;
        break;
      case 'mi':
        result = initNum * miToKm;
        break;
      case 'km':
        result = initNum / miToKm;
        break;
      case 'lbs':
        result = initNum * lbsToKg;
        break;
      case 'kg':
        result = initNum / lbsToKg;
        break;
      default:
        return undefined;
    }

    return parseFloat(result.toFixed(5));
  };

  
  this.getString = function(initNum, initUnit, returnNum, returnUnit) {
    const initSpelled = this.spellOutUnit(initUnit);
    const returnSpelled = this.spellOutUnit(returnUnit);
    return `${initNum} ${initSpelled} converts to ${returnNum} ${returnSpelled}`;
  };

}

module.exports = ConvertHandler;

