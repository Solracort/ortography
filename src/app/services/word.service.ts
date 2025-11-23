import { Injectable } from '@angular/core';

export interface Word {
  text: string;
  syllables: string[];
  stressedSyllableIndex: number;
  type: 'aguda' | 'llana' | 'esdrujula';
  grade: number;
}

@Injectable({
  providedIn: 'root'
})
export class WordService {
  private words: Word[] = [
    // 2º de primaria (6-7 años) - palabras simples - 32 palabras
    { text: 'ca-mi-sa', syllables: ['ca', 'mi', 'sa'], stressedSyllableIndex: 1, type: 'llana', grade: 2 },
    { text: 'es-col', syllables: ['es', 'col'], stressedSyllableIndex: 1, type: 'aguda', grade: 2 },
    { text: 'ni-ño', syllables: ['ni', 'ño'], stressedSyllableIndex: 0, type: 'llana', grade: 2 },
    { text: 'sol', syllables: ['sol'], stressedSyllableIndex: 0, type: 'aguda', grade: 2 },
    { text: 'ga-to', syllables: ['ga', 'to'], stressedSyllableIndex: 0, type: 'llana', grade: 2 },
    { text: 'pe-rro', syllables: ['pe', 'rro'], stressedSyllableIndex: 0, type: 'llana', grade: 2 },
    { text: 'pa-pá', syllables: ['pa', 'pá'], stressedSyllableIndex: 1, type: 'aguda', grade: 2 },
    { text: 'ma-má', syllables: ['ma', 'má'], stressedSyllableIndex: 1, type: 'aguda', grade: 2 },
    { text: 'li-bro', syllables: ['li', 'bro'], stressedSyllableIndex: 0, type: 'llana', grade: 2 },
    { text: 'lu-na', syllables: ['lu', 'na'], stressedSyllableIndex: 0, type: 'llana', grade: 2 },
    { text: 'sa-po', syllables: ['sa', 'po'], stressedSyllableIndex: 0, type: 'llana', grade: 2 },
    { text: 'pa-ja-ro', syllables: ['pa', 'ja', 'ro'], stressedSyllableIndex: 0, type: 'llana', grade: 2 },
    { text: 'me-sa', syllables: ['me', 'sa'], stressedSyllableIndex: 0, type: 'llana', grade: 2 },
    { text: 'ca-sa', syllables: ['ca', 'sa'], stressedSyllableIndex: 0, type: 'llana', grade: 2 },
    { text: 'pan', syllables: ['pan'], stressedSyllableIndex: 0, type: 'aguda', grade: 2 },
    { text: 'mar', syllables: ['mar'], stressedSyllableIndex: 0, type: 'aguda', grade: 2 },
    { text: 'flor', syllables: ['flor'], stressedSyllableIndex: 0, type: 'aguda', grade: 2 },
    { text: 'a-bue-la', syllables: ['a', 'bue', 'la'], stressedSyllableIndex: 0, type: 'llana', grade: 2 },
    { text: 'a-bue-lo', syllables: ['a', 'bue', 'lo'], stressedSyllableIndex: 0, type: 'llana', grade: 2 },
    { text: 'her-ma-no', syllables: ['her', 'ma', 'no'], stressedSyllableIndex: 0, type: 'llana', grade: 2 },
    { text: 'so-la', syllables: ['so', 'la'], stressedSyllableIndex: 0, type: 'llana', grade: 2 },
    { text: 'sol-dad', syllables: ['sol', 'dad'], stressedSyllableIndex: 1, type: 'aguda', grade: 2 },
    { text: 'na-riz', syllables: ['na', 'riz'], stressedSyllableIndex: 1, type: 'aguda', grade: 2 },
    { text: 'o-jo', syllables: ['o', 'jo'], stressedSyllableIndex: 0, type: 'llana', grade: 2 },
    { text: 'bo-ca', syllables: ['bo', 'ca'], stressedSyllableIndex: 0, type: 'llana', grade: 2 },
    { text: 'ma-no', syllables: ['ma', 'no'], stressedSyllableIndex: 0, type: 'llana', grade: 2 },
    { text: 'pie', syllables: ['pie'], stressedSyllableIndex: 0, type: 'aguda', grade: 2 },
    { text: 'ca-be-za', syllables: ['ca', 'be', 'za'], stressedSyllableIndex: 0, type: 'llana', grade: 2 },
    { text: 'cor-a-zon', syllables: ['cor', 'a', 'zon'], stressedSyllableIndex: 2, type: 'aguda', grade: 2 },
    { text: 'a-mi-go', syllables: ['a', 'mi', 'go'], stressedSyllableIndex: 0, type: 'llana', grade: 2 },
    { text: 'ne-ne', syllables: ['ne', 'ne'], stressedSyllableIndex: 0, type: 'llana', grade: 2 },
    { text: 're-loj', syllables: ['re', 'loj'], stressedSyllableIndex: 1, type: 'aguda', grade: 2 },

    // 3º de primaria (8-9 años) - 32 palabras
    { text: 'a-mí-go', syllables: ['a', 'mí', 'go'], stressedSyllableIndex: 1, type: 'llana', grade: 3 },
    { text: 'mae-stro', syllables: ['mae', 'stro'], stressedSyllableIndex: 0, type: 'llana', grade: 3 },
    { text: 'can-ción', syllables: ['can', 'ción'], stressedSyllableIndex: 1, type: 'aguda', grade: 3 },
    { text: 're-loj', syllables: ['re', 'loj'], stressedSyllableIndex: 1, type: 'aguda', grade: 3 },
    { text: 'ár-bol', syllables: ['ár', 'bol'], stressedSyllableIndex: 0, type: 'llana', grade: 3 },
    { text: 'co-lor', syllables: ['co', 'lor'], stressedSyllableIndex: 1, type: 'aguda', grade: 3 },
    { text: 'ven-ta-na', syllables: ['ven', 'ta', 'na'], stressedSyllableIndex: 0, type: 'llana', grade: 3 },
    { text: 'pa-la-bra', syllables: ['pa', 'la', 'bra'], stressedSyllableIndex: 0, type: 'llana', grade: 3 },
    { text: 'si-lla', syllables: ['si', 'lla'], stressedSyllableIndex: 0, type: 'llana', grade: 3 },
    { text: 'pú-bli-co', syllables: ['pú', 'bli', 'co'], stressedSyllableIndex: 0, type: 'esdrujula', grade: 3 },
    { text: 'es-cu-ela', syllables: ['es', 'cue', 'la'], stressedSyllableIndex: 0, type: 'llana', grade: 3 },
    { text: 'li-bro', syllables: ['li', 'bro'], stressedSyllableIndex: 0, type: 'llana', grade: 3 },
    { text: 'es-cri-tor', syllables: ['es', 'cri', 'tor'], stressedSyllableIndex: 2, type: 'aguda', grade: 3 },
    { text: 'pin-tar', syllables: ['pin', 'tar'], stressedSyllableIndex: 1, type: 'aguda', grade: 3 },
    { text: 'ca-rre-ta', syllables: ['ca', 'rre', 'ta'], stressedSyllableIndex: 1, type: 'llana', grade: 3 },
    { text: 'co-che', syllables: ['co', 'che'], stressedSyllableIndex: 0, type: 'llana', grade: 3 },
    { text: 'pas-tel', syllables: ['pas', 'tel'], stressedSyllableIndex: 1, type: 'aguda', grade: 3 },
    { text: 'a-zu-car', syllables: ['a', 'zu', 'car'], stressedSyllableIndex: 0, type: 'llana', grade: 3 },
    { text: 'sal', syllables: ['sal'], stressedSyllableIndex: 0, type: 'aguda', grade: 3 },
    { text: 'col', syllables: ['col'], stressedSyllableIndex: 0, type: 'aguda', grade: 3 },
    { text: 've-ces', syllables: ['ve', 'ces'], stressedSyllableIndex: 0, type: 'llana', grade: 3 },
    { text: 'a-gua', syllables: ['a', 'gua'], stressedSyllableIndex: 0, type: 'llana', grade: 3 },
    { text: 'fue-go', syllables: ['fue', 'go'], stressedSyllableIndex: 0, type: 'llana', grade: 3 },
    { text: 'vien-to', syllables: ['vien', 'to'], stressedSyllableIndex: 0, type: 'llana', grade: 3 },
    { text: 'llu-via', syllables: ['llu', 'via'], stressedSyllableIndex: 0, type: 'llana', grade: 3 },
    { text: 'ar-ma-ri-o', syllables: ['ar', 'ma', 'rio'], stressedSyllableIndex: 1, type: 'llana', grade: 3 },
    { text: 'es-cu-do', syllables: ['es', 'cu', 'do'], stressedSyllableIndex: 0, type: 'llana', grade: 3 },
    { text: 'e-je', syllables: ['e', 'je'], stressedSyllableIndex: 0, type: 'llana', grade: 3 },
    { text: 'des-nu-do', syllables: ['des', 'nu', 'do'], stressedSyllableIndex: 1, type: 'llana', grade: 3 },
    { text: 're-ca-ra-do', syllables: ['re', 'ca', 'ra', 'do'], stressedSyllableIndex: 2, type: 'llana', grade: 3 },
    { text: 'a-yu-da', syllables: ['a', 'yu', 'da'], stressedSyllableIndex: 0, type: 'llana', grade: 3 },
    { text: 'de-ud', syllables: ['deud'], stressedSyllableIndex: 0, type: 'aguda', grade: 3 },

    // 4º de primaria (9-10 años) - 32 palabras
    { text: 'ac-ción', syllables: ['ac', 'ción'], stressedSyllableIndex: 1, type: 'aguda', grade: 4 },
    { text: 'mú-si-ca', syllables: ['mú', 'si', 'ca'], stressedSyllableIndex: 0, type: 'esdrujula', grade: 4 },
    { text: 'es-tu-dian-te', syllables: ['es', 'tu', 'dian', 'te'], stressedSyllableIndex: 2, type: 'llana', grade: 4 },
    { text: 'pri-me-ro', syllables: ['pri', 'me', 'ro'], stressedSyllableIndex: 0, type: 'llana', grade: 4 },
    { text: 'ma-ra-vi-lla', syllables: ['ma', 'ra', 'vi', 'lla'], stressedSyllableIndex: 2, type: 'llana', grade: 4 },
    { text: 'sí-la-ba', syllables: ['sí', 'la', 'ba'], stressedSyllableIndex: 0, type: 'esdrujula', grade: 4 },
    { text: 'a-bril', syllables: ['a', 'bril'], stressedSyllableIndex: 1, type: 'aguda', grade: 4 },
    { text: 'bo-te-lla', syllables: ['bo', 'te', 'lla'], stressedSyllableIndex: 1, type: 'llana', grade: 4 },
    { text: 'in-ter-net', syllables: ['in', 'ter', 'net'], stressedSyllableIndex: 2, type: 'aguda', grade: 4 },
    { text: 'te-lé-fo-no', syllables: ['te', 'lé', 'fo', 'no'], stressedSyllableIndex: 1, type: 'esdrujula', grade: 4 },
    { text: 'ma-te-má-ti-ca', syllables: ['ma', 'te', 'má', 'ti', 'ca'], stressedSyllableIndex: 2, type: 'esdrujula', grade: 4 },
    { text: 'o-ple-ción', syllables: ['o', 'ple', 'ción'], stressedSyllableIndex: 2, type: 'aguda', grade: 4 },
    { text: 'in-for-ma-ción', syllables: ['in', 'for', 'ma', 'ción'], stressedSyllableIndex: 3, type: 'aguda', grade: 4 },
    { text: 'so-lu-ción', syllables: ['so', 'lu', 'ción'], stressedSyllableIndex: 2, type: 'aguda', grade: 4 },
    { text: 'con-tri-bu-ción', syllables: ['con', 'tri', 'bu', 'ción'], stressedSyllableIndex: 3, type: 'aguda', grade: 4 },
    { text: 'e-co-no-mí-a', syllables: ['e', 'co', 'no', 'mí', 'a'], stressedSyllableIndex: 3, type: 'aguda', grade: 4 },
    { text: 'geo-gra-fí-a', syllables: ['geo', 'gra', 'fí', 'a'], stressedSyllableIndex: 2, type: 'aguda', grade: 4 },
    { text: 'his-to-ria', syllables: ['his', 'to', 'ria'], stressedSyllableIndex: 1, type: 'llana', grade: 4 },
    { text: 'de-mocrá-ti-co', syllables: ['de', 'mo', 'crá', 'ti', 'co'], stressedSyllableIndex: 2, type: 'esdrujula', grade: 4 },
    { text: 'pro-fe-sor', syllables: ['pro', 'fe', 'sor'], stressedSyllableIndex: 2, type: 'aguda', grade: 4 },
    { text: 'a-ni-mal', syllables: ['a', 'ni', 'mal'], stressedSyllableIndex: 2, type: 'aguda', grade: 4 },
    { text: 've-ge-tal', syllables: ['ve', 'ge', 'tal'], stressedSyllableIndex: 2, type: 'aguda', grade: 4 },
    { text: 'ór-ga-no', syllables: ['ór', 'ga', 'no'], stressedSyllableIndex: 0, type: 'esdrujula', grade: 4 },
    { text: 'a-gle', syllables: ['a', 'gle'], stressedSyllableIndex: 0, type: 'llana', grade: 4 },
    { text: 'sen-ti-men-to', syllables: ['sen', 'ti', 'men', 'to'], stressedSyllableIndex: 2, type: 'llana', grade: 4 },
    { text: 'mo-vi-mien-to', syllables: ['mo', 'vi', 'mien', 'to'], stressedSyllableIndex: 2, type: 'llana', grade: 4 },
    { text: 'e-lec-ción', syllables: ['e', 'lec', 'ción'], stressedSyllableIndex: 2, type: 'aguda', grade: 4 },
    { text: 're-fle-xión', syllables: ['re', 'fle', 'xión'], stressedSyllableIndex: 2, type: 'aguda', grade: 4 },
    { text: 'pro-te-ción', syllables: ['pro', 'tec', 'ción'], stressedSyllableIndex: 2, type: 'aguda', grade: 4 },
    { text: 'e-xa-men', syllables: ['e', 'xa', 'men'], stressedSyllableIndex: 1, type: 'llana', grade: 4 },
    { text: 'pa-la-don', syllables: ['pa', 'la', 'don'], stressedSyllableIndex: 2, type: 'aguda', grade: 4 },
    { text: 'in-te-rés', syllables: ['in', 'te', 'rés'], stressedSyllableIndex: 2, type: 'aguda', grade: 4 },

    // 5º de primaria (10-11 años) - 32 palabras
    { text: 're-co-no-ci-mien-to', syllables: ['re', 'co', 'no', 'ci', 'mien', 'to'], stressedSyllableIndex: 4, type: 'llana', grade: 5 },
    { text: 'com-pu-ta-do-ra', syllables: ['com', 'pu', 'ta', 'do', 'ra'], stressedSyllableIndex: 3, type: 'llana', grade: 5 },
    { text: 'a-dios', syllables: ['a', 'dios'], stressedSyllableIndex: 1, type: 'aguda', grade: 5 },
    { text: 'pre-fe-ren-cia', syllables: ['pre', 'fe', 'ren', 'cia'], stressedSyllableIndex: 2, type: 'llana', grade: 5 },
    { text: 'es-tí-mu-lo', syllables: ['es', 'tí', 'mu', 'lo'], stressedSyllableIndex: 1, type: 'esdrujula', grade: 5 },
    { text: 'o-por-tu-ni-dad', syllables: ['o', 'por', 'tu', 'ni', 'dad'], stressedSyllableIndex: 4, type: 'aguda', grade: 5 },
    { text: 'for-ma-ción', syllables: ['for', 'ma', 'ción'], stressedSyllableIndex: 2, type: 'aguda', grade: 5 },
    { text: 'prin-ci-pal', syllables: ['prin', 'ci', 'pal'], stressedSyllableIndex: 2, type: 'aguda', grade: 5 },
    { text: 'bú-fa-lo', syllables: ['bú', 'fa', 'lo'], stressedSyllableIndex: 0, type: 'esdrujula', grade: 5 },
    { text: 'es-pe-cie', syllables: ['es', 'pe', 'cie'], stressedSyllableIndex: 1, type: 'llana', grade: 5 },
    { text: 'trans-for-ma-ción', syllables: ['trans', 'for', 'ma', 'ción'], stressedSyllableIndex: 3, type: 'aguda', grade: 5 },
    { text: 'dis-ci-pli-na', syllables: ['dis', 'ci', 'pli', 'na'], stressedSyllableIndex: 2, type: 'llana', grade: 5 },
    { text: 'ex-pre-sión', syllables: ['ex', 'pre', 'sión'], stressedSyllableIndex: 2, type: 'aguda', grade: 5 },
    { text: 'sub-ma-ri-no', syllables: ['sub', 'ma', 'ri', 'no'], stressedSyllableIndex: 2, type: 'llana', grade: 5 },
    { text: 'con-ti-nen-te', syllables: ['con', 'ti', 'nen', 'te'], stressedSyllableIndex: 2, type: 'llana', grade: 5 },
    { text: 'ce-le-bra-ción', syllables: ['ce', 'le', 'bra', 'ción'], stressedSyllableIndex: 3, type: 'aguda', grade: 5 },
    { text: 'so-ber-bio', syllables: ['so', 'ber', 'bio'], stressedSyllableIndex: 1, type: 'llana', grade: 5 },
    { text: 'tra-ba-jar', syllables: ['tra', 'ba', 'jar'], stressedSyllableIndex: 2, type: 'aguda', grade: 5 },
    { text: 'su-per-fi-cie', syllables: ['su', 'per', 'fi', 'cie'], stressedSyllableIndex: 1, type: 'llana', grade: 5 },
    { text: 'co-mpa-ñe-ro', syllables: ['com', 'pa', 'ñe', 'ro'], stressedSyllableIndex: 2, type: 'llana', grade: 5 },
    { text: 'com-pe-ten-cia', syllables: ['com', 'pe', 'ten', 'cia'], stressedSyllableIndex: 2, type: 'llana', grade: 5 },
    { text: 'con-cen-tra-ción', syllables: ['con', 'cen', 'tra', 'ción'], stressedSyllableIndex: 3, type: 'aguda', grade: 5 },
    { text: 'con-de-na-ción', syllables: ['con', 'de', 'na', 'ción'], stressedSyllableIndex: 3, type: 'aguda', grade: 5 },
    { text: 'de-pen-den-cia', syllables: ['de', 'pen', 'den', 'cia'], stressedSyllableIndex: 2, type: 'llana', grade: 5 },
    { text: 'di-ná-mi-co', syllables: ['di', 'ná', 'mi', 'co'], stressedSyllableIndex: 1, type: 'esdrujula', grade: 5 },
    { text: 'e-lás-ti-co', syllables: ['e', 'lás', 'ti', 'co'], stressedSyllableIndex: 1, type: 'esdrujula', grade: 5 },
    { text: 'en-fer-me-dad', syllables: ['en', 'fer', 'me', 'dad'], stressedSyllableIndex: 3, type: 'aguda', grade: 5 },
    { text: 'es-plen-di-do', syllables: ['es', 'plen', 'di', 'do'], stressedSyllableIndex: 1, type: 'llana', grade: 5 },
    { text: 'es-truc-tu-ra', syllables: ['es', 'truc', 'tu', 'ra'], stressedSyllableIndex: 2, type: 'llana', grade: 5 },
    { text: 'ex-ce-len-cia', syllables: ['ex', 'ce', 'len', 'cia'], stressedSyllableIndex: 2, type: 'llana', grade: 5 },
    { text: 'fan-tás-ti-co', syllables: ['fan', 'tás', 'ti', 'co'], stressedSyllableIndex: 1, type: 'esdrujula', grade: 5 },
    { text: 'fra-cas-o', syllables: ['fra', 'ca', 'so'], stressedSyllableIndex: 1, type: 'llana', grade: 5 },

    // 6º de primaria (11-12 años) - 32 palabras
    { text: 'ex-ter-mi-nio', syllables: ['ex', 'ter', 'mi', 'nio'], stressedSyllableIndex: 1, type: 'llana', grade: 6 },
    { text: 'des-a-gra-da-ble', syllables: ['des', 'a', 'gra', 'da', 'ble'], stressedSyllableIndex: 2, type: 'llana', grade: 6 },
    { text: 'ge-o-lo-gía', syllables: ['ge', 'o', 'lo', 'gí', 'a'], stressedSyllableIndex: 3, type: 'aguda', grade: 6 },
    { text: 'sa-tis-fac-ción', syllables: ['sa', 'tis', 'fac', 'ción'], stressedSyllableIndex: 3, type: 'aguda', grade: 6 },
    { text: 'mo-no-po-lio', syllables: ['mo', 'no', 'po', 'lio'], stressedSyllableIndex: 2, type: 'llana', grade: 6 },
    { text: 'ex-pe-ri-men-to', syllables: ['ex', 'pe', 'ri', 'men', 'to'], stressedSyllableIndex: 3, type: 'llana', grade: 6 },
    { text: 'au-to-no-mí-a', syllables: ['au', 'to', 'no', 'mí', 'a'], stressedSyllableIndex: 3, type: 'aguda', grade: 6 },
    { text: 'ca-rác-ter', syllables: ['ca', 'rác', 'ter'], stressedSyllableIndex: 1, type: 'esdrujula', grade: 6 },
    { text: 'a-rit-mé-ti-ca', syllables: ['a', 'rit', 'mé', 'ti', 'ca'], stressedSyllableIndex: 2, type: 'esdrujula', grade: 6 },
    { text: 'de-mo-cra-cia', syllables: ['de', 'mo', 'cra', 'cia'], stressedSyllableIndex: 2, type: 'llana', grade: 6 },
    { text: 'res-pon-sa-bi-li-dad', syllables: ['res', 'pon', 'sa', 'bi', 'li', 'dad'], stressedSyllableIndex: 5, type: 'aguda', grade: 6 },
    { text: 'con-ci-li-a-ción', syllables: ['con', 'ci', 'li', 'a', 'ción'], stressedSyllableIndex: 4, type: 'aguda', grade: 6 },
    { text: 'dis-tri-bu-ción', syllables: ['dis', 'tri', 'bu', 'ción'], stressedSyllableIndex: 3, type: 'aguda', grade: 6 },
    { text: 'es-pé-ci-men', syllables: ['es', 'pé', 'ci', 'men'], stressedSyllableIndex: 1, type: 'esdrujula', grade: 6 },
    { text: 'ex-cel-so', syllables: ['ex', 'cel', 'so'], stressedSyllableIndex: 1, type: 'llana', grade: 6 },
    { text: 'ex-ceP-ción', syllables: ['ex', 'cep', 'ción'], stressedSyllableIndex: 2, type: 'aguda', grade: 6 },
    { text: 'ex-ci-ta-ción', syllables: ['ex', 'ci', 'ta', 'ción'], stressedSyllableIndex: 3, type: 'aguda', grade: 6 },
    { text: 'ex-pedi-ción', syllables: ['ex', 'pe', 'di', 'ción'], stressedSyllableIndex: 3, type: 'aguda', grade: 6 },
    { text: 'fan-tás-ma', syllables: ['fan', 'tás', 'ma'], stressedSyllableIndex: 1, type: 'esdrujula', grade: 6 },
    { text: 'fe-me-ni-no', syllables: ['fe', 'me', 'ni', 'no'], stressedSyllableIndex: 1, type: 'llana', grade: 6 },
    { text: 'fí-si-ca', syllables: ['fí', 'si', 'ca'], stressedSyllableIndex: 0, type: 'esdrujula', grade: 6 },
    { text: 'frag-men-to', syllables: ['frag', 'men', 'to'], stressedSyllableIndex: 1, type: 'llana', grade: 6 },
    { text: 'fre-cuen-cia', syllables: ['fre', 'cuen', 'cia'], stressedSyllableIndex: 1, type: 'llana', grade: 6 },
    { text: 'ge-ne-ra-ción', syllables: ['ge', 'ne', 'ra', 'ción'], stressedSyllableIndex: 3, type: 'aguda', grade: 6 },
    { text: 'ge-o-gra-fia', syllables: ['ge', 'o', 'gra', 'fia'], stressedSyllableIndex: 2, type: 'llana', grade: 6 },
    { text: 'gra-má-ti-ca', syllables: ['gra', 'má', 'ti', 'ca'], stressedSyllableIndex: 1, type: 'esdrujula', grade: 6 },
    { text: 'hi-po-cre-sí-a', syllables: ['hi', 'po', 'cre', 'sí', 'a'], stressedSyllableIndex: 3, type: 'aguda', grade: 6 },
    { text: 'his-tó-ri-co', syllables: ['his', 'tó', 'ri', 'co'], stressedSyllableIndex: 1, type: 'esdrujula', grade: 6 },
    { text: 'ho-mo-gé-neo', syllables: ['ho', 'mo', 'gé', 'neo'], stressedSyllableIndex: 2, type: 'esdrujula', grade: 6 },
    { text: 'i-li-cí-to', syllables: ['i', 'lí', 'ci', 'to'], stressedSyllableIndex: 1, type: 'esdrujula', grade: 6 },
    { text: 'il-mi-ta-ble', syllables: ['il', 'mi', 'ta', 'ble'], stressedSyllableIndex: 1, type: 'llana', grade: 6 },
    { text: 'im-pe-ra-dor', syllables: ['im', 'pe', 'ra', 'dor'], stressedSyllableIndex: 3, type: 'aguda', grade: 6 },
  ];

  constructor() {}

  getWordsByGrade(grade: number): Word[] {
    return this.words.filter(word => word.grade === grade);
  }

  getRandomWord(grade: number): Word {
    const wordsForGrade = this.getWordsByGrade(grade);
    return wordsForGrade[Math.floor(Math.random() * wordsForGrade.length)];
  }

  getWordsByType(grade: number, type: 'aguda' | 'llana' | 'esdrujula'): Word[] {
    return this.words.filter(word => word.grade === grade && word.type === type);
  }

  getAllGrades(): number[] {
    return [2, 3, 4, 5, 6];
  }
}
