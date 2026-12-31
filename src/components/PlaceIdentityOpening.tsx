import React from 'react';
import extraMetadata from '../data/identity-photos.json';
import photo0 from '../assets/images/delhi-identity.jpg';
import photo1 from '../assets/images/kolkata-identity.jpg';
import photo2 from '../assets/images/chennai-identity.jpg';
import photo3 from '../assets/images/hyderabad-identity.jpg';
import photo4 from '../assets/images/madurai-identity.jpg';
import photo5 from '../assets/images/leh-identity.jpg';
import photo6 from '../assets/images/gangtok-identity.jpg';
import photo7 from '../assets/images/hampi-identity.jpg';
import photo8 from '../assets/images/shantiniketan-identity.jpg';
import photo9 from '../assets/images/mawlynnong-identity.jpg';
import photo10 from '../assets/images/dhordo-identity.jpg';
import photo11 from '../assets/images/kumbalangi-identity.jpg';
import photo12 from '../assets/images/ziro-valley-identity.jpg';
import photo13 from '../assets/images/surat-identity.jpg';
import photo14 from '../assets/images/indore-identity.jpg';
import photo15 from '../assets/images/varanasi-identity.jpg';
import photo16 from '../assets/images/bhubaneswar-identity.jpg';
import photo17 from '../assets/images/dehradun-identity.jpg';
import jaipur from '../assets/images/jaipur-identity.jpg';
import mumbai from '../assets/images/mumbai-identity.jpg';
import bengaluru from '../assets/images/bengaluru-identity.jpg';
const photos:Record<string,{image:string;label:string;date:string;author:string;url:string;license:string;licenseUrl:string}>= {
 jaipur:{image:jaipur,label:'Hawa Mahal, Jaipur',date:'18 March 2016',author:'A.Savin, Wikipedia',url:'https://commons.wikimedia.org/wiki/File:Jaipur_03-2016_27_Hawa_Mahal_-_Palace_of_the_Winds.jpg',license:'Free Art License',licenseUrl:'https://artlibre.org/licence/lal/en/'},
 mumbai:{image:mumbai,label:'Marine Drive seen from Malabar Hill, Mumbai',date:'13 March 2016',author:'A.Savin, Wikipedia',url:'https://commons.wikimedia.org/wiki/File:Mumbai_03-2016_27_skyline_at_Marine_Drive.jpg',license:'Free Art License',licenseUrl:'https://artlibre.org/licence/lal/en/'},
 bengaluru:{image:bengaluru,label:'Ulsoor Lake seen from the Public Utility Building, Bengaluru',date:'10 January 2009',author:'Prateek Karandikar',url:'https://commons.wikimedia.org/wiki/File:Ulsoor_Lake_from_a_distance.JPG',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
};
Object.assign(photos, Object.fromEntries(Object.entries(extraMetadata).map(([id,m])=>[id,{...m,image:({'delhi':photo0,'kolkata':photo1,'chennai':photo2,'hyderabad':photo3,'madurai':photo4,'leh':photo5,'gangtok':photo6,'hampi':photo7,'shantiniketan':photo8,'mawlynnong':photo9,'dhordo':photo10,'kumbalangi':photo11,'ziro-valley':photo12,'surat':photo13,'indore':photo14,'varanasi':photo15,'bhubaneswar':photo16,'dehradun':photo17} as Record<string,string>)[id]}])));
export const hasIdentityOpening=(id:string)=>id in photos||['hiware-bazar','piplantri'].includes(id);
export function PlaceIdentityOpening({id,name,state,invitation}:{id:string;name:string;state:string;invitation:string}){
 const p=photos[id];if(!p)return <section className={'identity-opening identity-'+id}><div className="identity-title"><p className="identity-kicker">{state} · India from within</p><h1>{name}</h1><p className="identity-invitation">{invitation}</p><a className="identity-enter" href="#orientation">Enter the place ↓</a></div><div className="identity-nonphoto" aria-hidden="true">{Array.from({length:9},(_,i)=><span key={i}/>)}</div><p className="identity-credit">Original abstract composition. Not a site drawing, traditional motif or picture of local people.</p></section>;return <section className={'identity-opening identity-'+id}>
 <div className="identity-title"><p className="identity-kicker">{state} · India from within</p><h1>{name}</h1><p className="identity-invitation">{invitation}</p><a className="identity-enter" href="#orientation">Enter the place ↓</a></div>
 <figure className="identity-image"><img src={p.image} alt={p.label}/><figcaption>{p.label} · {p.date}</figcaption></figure>
 <p className="identity-credit">Photograph: <a href={p.url}>{p.author}</a> · <a href={p.licenseUrl}>{p.license}</a> · cropped for this layout. A dated view, not a record of today's conditions.</p>
 </section>
}
