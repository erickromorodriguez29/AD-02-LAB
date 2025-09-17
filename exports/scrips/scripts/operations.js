// cuando exportamos una clase todo lo de adentro es exportado
export class Operations {
    static add(a, b) {
        return a + b;
    }
    // iva total 
    static getTotalWithIva(amount) {
        return amount * 1.16;
    }   
    // solo iva

    static getIva(amount) {
        return amount * 0.16;
    }


    /**
     4,910.19	8,629.20	288.33	10.88
     8,629.21	10,031.07	692.96	16.00
     10,031.08	12,009.94	917.26	17.92
     12,009.95	24,222.31	1,271.87	21.36
    24,222.32	38,177.69	3,880.44	23.52
    4,910.19	8,629.20	288.33	10.88
    isr = cuatoFija + (salary - limiteInferios ) * porcentaje ISR

     */

    // get isr
    static getISR(salary){
        //arrays porcentaje isr reprecentacion decimal
        const porcentajesISR = [0.1088, 0.16, 0.1792, 0.2136, 0.2352];
        const cuotaFija = [288.33, 692.96, 917.26, 1271.87, 3880.44];
        switch(true){
            case salary >= 4910.19 && salary <= 8629.20:
                return cuotaFija[0] + (porcentajesISR[0] * (salary - 4910.19));
                break;
            case salary >= 8629.21 && salary <= 10031.07:
                return cuotaFija[1] + (porcentajesISR[1] * (salary - 8629.21));
                break;
            case salary >= 10031.08 && salary <= 12009.94:
                return cuotaFija[2] + (porcentajesISR[2] * (salary - 10031.08));
                break;
            case salary >= 12009.95 && salary <= 24222.31:
                return cuotaFija[3] + (porcentajesISR[3] * (salary - 12009.95));
                break;
            case salary >= 24222.32 && salary <= 38177.69:
                return cuotaFija[4] + (porcentajesISR[4] * (salary - 24222.32));
                break;
            default:
                return -1;
        }
    }
     /* 
   1. getSalaryMinusISR
   2. retornar el salario despues de la retencion del isr
   3. pro tip pueden ocupar el metodo get isr
  */
  static getSalaryMinusISR(salary) {
      return salary - this.getISR(salary);
  }
}