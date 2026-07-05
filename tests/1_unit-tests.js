const chai = require('chai');
let assert = chai.assert;
const ConvertHandler = require('../controllers/convertHandler.js');

let convertHandler = new ConvertHandler();

suite('Unit Tests', function () {

  suite('Function convertHandler.getNum(input)', function () {

    test('convertHandler debería leer correctamente una entrada de número entero.', function (done) {
      let input = '32L';
      assert.equal(convertHandler.getNum(input), 32);
      done();
    });

    test('convertHandler debería leer correctamente una entrada de número decimal.', function (done) {
      let input = '32.5L';
      assert.equal(convertHandler.getNum(input), 32.5);
      done();
    });

    test('convertHandler debería leer correctamente una entrada fraccional.', function (done) {
      let input = '32/5L';
      assert.equal(convertHandler.getNum(input), 32 / 5);
      done();
    });

    test('convertHandler debería leer correctamente una entrada fraccional con un decimal.', function (done) {
      let input = '32.5/5L';
      assert.equal(convertHandler.getNum(input), 32.5 / 5);
      done();
    });

    test('convertHandler debería devolver correctamente un error en una fracción doble (i.e. 3/2/3).', function (done) {
      let input = '3/2/3L';
      assert.equal(convertHandler.getNum(input), 'invalid number');
      done();
    });

    test('convertHandler debería predeterminar correctamente una entrada numérica de 1 cuando no se proporciona ninguna entrada numérica.', function (done) {
      let input = 'L';
      assert.equal(convertHandler.getNum(input), 1);
      done();
    });

  });

  suite('Function convertHandler.getUnit(input)', function () {

    test('convertHandler debería leer correctamente cada unidad de las entradas válidas.', function (done) {
      let input = ['gal', 'l', 'mi', 'km', 'lbs', 'kg', 'GAL', 'L', 'MI', 'KM', 'LBS', 'KG'];
      let expected = ['gal', 'L', 'mi', 'km', 'lbs', 'kg', 'gal', 'L', 'mi', 'km', 'lbs', 'kg'];
      input.forEach(function (ele, i) {
        assert.equal(convertHandler.getUnit(ele), expected[i]);
      });
      done();
    });

    test('convertHandler debería devolver correctamente un error por cada unidad de entrada no válida.', function (done) {
      let invalidUnits = ['kilograms', 'litre', 'gallon', 'miles', 'kgg', 'll', 'foo'];
      invalidUnits.forEach(function (ele) {
        assert.equal(convertHandler.getUnit(ele), 'invalid unit');
      });
      done();
    });

  });

  suite('Function convertHandler.getReturnUnit(initUnit)', function () {

    test('convertHandler debería devolver la unidad de retorno correcta para cada unidad de entrada válida.', function (done) {
      let input = ['gal', 'l', 'mi', 'km', 'lbs', 'kg'];
      let expected = ['L', 'gal', 'km', 'mi', 'kg', 'lbs'];
      input.forEach(function (ele, i) {
        assert.equal(convertHandler.getReturnUnit(ele), expected[i]);
      });
      done();
    });

  });

  suite('Function convertHandler.spellOutUnit(unit)', function () {

    test('convertHandler debería devolver correctamente la unidad de cadena deletreada para cada unidad de entrada válida.', function (done) {
      let input = ['gal', 'l', 'mi', 'km', 'lbs', 'kg'];
      let expected = ['gallons', 'liters', 'miles', 'kilometers', 'pounds', 'kilograms'];
      input.forEach(function (ele, i) {
        assert.equal(convertHandler.spellOutUnit(ele), expected[i]);
      });
      done();
    });

  });

  suite('Function convertHandler.convert(initNum, initUnit)', function () {

    test('convertHandler debe convertir correctamente gal a L.', function (done) {
      let input = [5, 'gal'];
      let expected = 18.9271;
      assert.approximately(convertHandler.convert(input[0], input[1]), expected, 0.1);
      done();
    });

    test('convertHandler debe convertir correctamente L a gal.', function (done) {
      let input = [5, 'L'];
      let expected = 1.32086;
      assert.approximately(convertHandler.convert(input[0], input[1]), expected, 0.1);
      done();
    });

    test('convertHandler debería convertir correctamente mi a km.', function (done) {
      let input = [5, 'mi'];
      let expected = 8.0467;
      assert.approximately(convertHandler.convert(input[0], input[1]), expected, 0.1);
      done();
    });

    test('convertHandler debería convertir correctamente km a mi.', function (done) {
      let input = [5, 'km'];
      let expected = 3.10686;
      assert.approximately(convertHandler.convert(input[0], input[1]), expected, 0.1);
      done();
    });

    test('convertHandler debería convertir correctamente lbs a kg.', function (done) {
      let input = [5, 'lbs'];
      let expected = 2.26796;
      assert.approximately(convertHandler.convert(input[0], input[1]), expected, 0.1);
      done();
    });

    test('convertHandler debería convertir correctamente kg a lbs.', function (done) {
      let input = [5, 'kg'];
      let expected = 11.02312;
      assert.approximately(convertHandler.convert(input[0], input[1]), expected, 0.1);
      done();
    });

  });

});
