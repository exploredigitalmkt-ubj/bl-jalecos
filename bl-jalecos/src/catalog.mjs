// Fotos editoriais provisórias, independentes dos registros comerciais.
export const categories = [
  {id:'jalecos',name:'Jalecos',image:'estilo-0',alt:'Jaleco branco de lapela com bolsos sobre uma blusa bege',description:'Conheça os cortes e detalhes dos jalecos disponíveis com a nossa equipe.'},
  {id:'scrubs',name:'Scrubs',image:'editorial-1',alt:'Conjunto de scrub azul-marinho com decote em V',description:'Conheça as cores e os cortes de scrubs para compor seu look de trabalho.'}
]
export const editorial = [
  {category:'scrubs',name:'Tons de verde',image:'editorial-3',alt:'Scrub em verde suave com calça de cordão',interest:'um scrub em tom de verde'},
  {category:'jalecos',name:'Gola alta',image:'editorial-2',alt:'Jaleco branco de gola alta e botões frontais',interest:'um jaleco branco de gola alta'},
  {category:'scrubs',name:'Tons terrosos',image:'estilo-1',alt:'Scrub em tom terracota com bolsos frontais',interest:'um scrub em tom terroso'}
]
/**
 * @typedef {{sku:string,color:string,size:string,available:boolean,readyToShip:boolean,priceCents?:number}} Variant
 * @typedef {{bust?:number,waist?:number,hips?:number,length?:number}} MeasurementsCm
 * @typedef {{slug:string,category:string,name:string,images:{src:string,alt:string}[],description:string,variants:Variant[],sizeGuide?:Record<string,MeasurementsCm>}} Product
 */
/** @type {Product[]} */
export const products = []
