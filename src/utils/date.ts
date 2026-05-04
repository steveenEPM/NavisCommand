// @ts-ignore
import 'moment/locale/es'
import moment from 'moment';
/**
 * @description Convierte una fecha a un string formateado en español.
 * @params date: any - La fecha a transformar (Date, string, ISO o moment).
 * @params formatStr: string - (Opcional) El formato deseado. Por defecto es 'D MMMM'.

 * 
 *  * --- GUÍA DE FORMATOS (Moment.js) ---
 * D, DD    -> Día del mes (1, 01)
 * Do       -> Día del mes con ordinal (1º)
 * dddd     -> Nombre del día (lunes, martes...)
 * ddd      -> Nombre corto (lun., mar...)
 * MMMM     -> Nombre del mes (enero, febrero...)
 * MMM      -> Nombre corto del mes (ene., feb...)
 * MM       -> Mes en número (01, 02...)
 * YYYY     -> Año completo (2026)
 * YY       -> Año corto (26)
 * HH, mm   -> Horas (24h) y minutos
 * [texto]  -> Para escapar palabras (ej: [a las])
 * L, LL    -> Formatos locales (12/02/2026 o 12 de febrero de 2026)

*  @example 
 * Resultado esperado: "12 febrero 2026"
    const fechaConAnio = onDateChange(new Date(), 'D MMMM YYYY');

// Si quieres que incluya la palabra "de": "12 de febrero de 2026"
    const fechaConDe = onDateChange(new Date(), 'D [de] MMMM [de] YYYY'

 */
export const onDateChange = (date: any, formatStr: string = 'D MMMM'): string => {

    const formattedDate = moment(date)
        .locale('es')
        .format(formatStr);

    return formattedDate;
};