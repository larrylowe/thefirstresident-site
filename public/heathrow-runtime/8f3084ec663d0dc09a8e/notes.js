import primary,{secondary,extra} from './primary.js'
import {v,pi} from './mesh.js'
import {hero} from './field.js'
import {yardCollar} from './plan.js'
const items=[]
function main(id,point,dist,az,el,source,reach=3){
 const [refs,title,body]=primary[id-1]
 items.push({id,point,dist,az,el,source,reach,title,body,refs})
}
function detail(title,point,dist,az,el,body,source='Reconstructed detail',reach=2.85){
 items.push({id:0,title,point,dist,az,el,body,source,reach})
}
main(1,hero,.395,.21,.23,'The stain is an authored reconstruction. No individual is identified. See also the Federal Writers’ Project, Born in Slavery, collection item mesn.026, on childhood work.',2.1)
main(2,v(3.14,1.56,2.94),1.54,pi,.088,'Solomon Northup, Twelve Years a Slave, chapter XII. He described Louisiana in a later decade.')
main(3,v(-1.45,1.19,.102),1.04,.24,.04,'Virginia housing accounts and archaeology at Mount Vernon. The repairs here are reconstructed.',2.47)
main(4,v(-2.63,.102,-3.054),.797,.74,.68,'The cloth is a reconstruction. The need for care runs through Charlotte’s story.',3.62)
main(5,v(8.04,1.032,-10.85),.466,.19,.76,'Spoilage at Heathrow is fictional. The separate Virginia account concerns Mount Vernon.')
main(6,yardCollar,.363,-.19,.46,'Study after Smithsonian NMAAHC 2014.63.2, 1800–1850. Exact form and placement reconstructed.')
main(7,v(-13.09,1.31,-9.19),1.81,-.38,.12,'Washington to Anthony Whitting, 20 January 1793. The letter concerns a different estate.')
main(8,v(-16.05,.89,-9.18),1.96,.31,.21,'Henry Watson, Narrative of Henry Watson, 1849. Watson described Mississippi. The placement here is reconstructed.')
main(9,v(-20.67,1,-18.64),2.62,1.33,.16,'Peter Randolph, Sketches of Slave Life, 1855. This enclosure and incident are fictional.',3.45)
main(10,v(-10.16,.86,-27.91),1.03,.067,.58,'From the novel. The arrangement is reconstructed.',3.1)
main(11,v(10.54,.925,-39.89),.862,pi,1.07,'Monticello dispersal sale, January 1827. Neither family is placed at Heathrow. The desk ledger is fictional.')
main(12,v(-.73,.61,-47.91),2.15,.54,.51,'The First Resident of Briar Glen, chapters 1–5 and 8. The ground-level location off the rear hall is an interpretation.')
detail('Sleeping pallet',v(-1.31,.18,-3.42),2.18,.22,.65,'Straw separates the cloth from the dirt. Rain coming through a seam in the roof could soak the place where a family had to sleep.','Housing reconstruction · H03',3.64)
detail('Cooking hearth',v(-3.91,.25,-2.35),1.24,1.28,.42,'The hearth heated this room and cooked the food. Keeping it alight meant bringing in fuel after the work demanded by the enslaver.','Housing reconstruction · H03',4.41)
detail('Water bucket',v(-3.31,.26,-1.27),.88,1.2,.48,'Water for drinking, cooking and washing had to be carried here. Each trip took time from rest and care.','Domestic reconstruction · H03',3.83)
detail('Mended garment',v(-2.84,1.13,-4),1.48,.28,.12,'A single garment could be worn, washed and mended repeatedly. The work of keeping it usable continued after dark.','Domestic reconstruction · H03',4.22)
detail('Clay vessels',v(-2.72,.109,-2.58),.79,.66,.78,'A cup and a bowl could pass between several hands at one meal. Their small size tells us little about whether there was enough food.','Domestic reconstruction · H03',3.36)
detail('Weighing sheet',v(4.34,.858,2.89),.636,pi,1.28,'The tally went from the field to the office. A number entered beside one day’s work could be used to demand more the next day.','Heathrow reconstruction · no names or quotas')
detail('Cotton sacks',v(2.71,.41,2.56),1.27,pi,.32,'The sacks carried lint to the scales. Each load carried the threat of punishment if the weight displeased the overseer.')
detail('Issue measures',v(7.11,1,-10.91),1,.12,.47,'A smaller measure for a child meant less to eat. Families had to find time to supplement what was issued.','Virginia food accounts · H04')
detail('The overseer’s book',v(-9.02,.876,-14.01),.85,.12,.89,'The same desk could hold a list of weights and a written pass. Even a short journey might depend on someone else’s permission.','Reconstruction · H07 and H09')
detail('Irons and chains',v(-15.18,1.38,-9.59),1.06,-.24,.11,'Wrist and ankle irons restricted even small movements. The sight of them made a threat present without a word being spoken.','Reconstructed objects · H05 and H07')
detail('Needle and thread',v(-9.67,.882,-27.84),.385,.14,.87,'Pins stand in a scrap of cloth. The thread trails away from the work. There is no telling when it was put down.','Literary reconstruction')
detail('A farm report',v(9.82,.916,-39.91),.684,pi,1.2,'“By Sickness: Pascall 4 days”\n\nWilliam Pearce’s report counted days of work lost. It leaves us to wonder who cared for Pascall and how ill he was.','Transcribed excerpt · William Pearce to George Washington, Mount Vernon, 19 November 1796 · H10. A separate Virginia property.')
detail('Instructions for overseers',v(11.28,.918,-39.86),.672,pi,1.18,'“without a written pass”\n\nA few words in a management book could put a visit to family beyond someone’s reach. The same publication included valuations of enslaved people.','Pleasant Suit, The Farmer’s Accountant and Instructions for Overseers, Richmond, 1828 · H09. Short excerpt, modern reading copy.')
detail('Washstand',v(1.09,.91,-49.41),1.02,-.41,.49,'The basin and stand occupied part of Charlotte’s small room. She was expected to take care of others in this house while still a child herself.','Established in the novel · C2 and C8',3.92)
detail('The window',v(-1.94,1.48,-46.51),1.44,1.57,.06,'The window was hard to move. From here the work beyond the house was still close enough to see.','Window from the novel · C2. View reconstructed.')
function apply(i,j){
 let [title,body]=secondary[j];Object.assign(items[i],{title,body})
}
for(let [i,j] of [[12,0],[13,1],[14,2],[15,3],[20,10],[21,6]])apply(i,j)
function secondaryAt(j,point,dist,az,el,credit,reach=3.4){const [title,body]=secondary[j];detail(title,point,dist,az,el,body,credit,reach)}
secondaryAt(4,v(-2.71,.096,-3.11),.528,.46,.78,'Ordinary care under enslavement · C1, H03',3.82)
secondaryAt(5,v(-2.09,1.34,-4.12),1.2,.296,.049,'Virginia housing evidence · H03',4.1)
secondaryAt(7,v(-14.83,1.32,-9.73),.59,-.1,.056,'Reconstruction · H05, H07')
secondaryAt(8,v(-13.953,1.003,-9.187),.647,.29,.42,'Historical context · John Brown, Slave Life in Georgia, 1855. The specific form at Heathrow is fictional.')
secondaryAt(9,v(-13.88,1.502,-9.778),1.09,-.36,.064,'Reconstruction · H06, H08')
secondaryAt(11,v(8.133,1.06,-10.793),.317,.22,.868,'Fictional spoilage · Virginia food context H04')
secondaryAt(12,v(13.231,1.451,-40.1),1.8,-1.57,.065,'Pleasant Suit, Richmond, 1828. The shelf arrangement is reconstructed.',4.2)
items[21].point.set(-15.39,1.39,-9.755)
items[21].source='Restraints · H05 and H07. Local forms reconstructed.'
items[11].source='Charlotte and her parentage belong to the novel. Virginia law followed the status of the mother. See the supplementary Field Note.'
items[1].source+=' Weighing and whipping are documented. A direct link to withholding a meal here is interpretive.'
items[2].source='Mount Vernon housing accounts and archaeology. The repairs here are reconstructed.'
items[7].source+=' Conditions varied. Exposure here reflects outdoor staging.'
items[10].source+=' Read the separate examples from Monticello below.'
items[6].source+=' The post here is reconstructed.'
items[8].point.set(-21.2,.72,-18.43)
items[8].dist=1.74
items[8].el=.143
items[8].az=1.38
export const supplement={id:0,point:items[11].point,dist:items[11].dist,az:.56,el:.47,title:extra[0],body:extra[1],source:'Virginia General Assembly, 1662 · Encyclopedia Virginia, Sexual Exploitation of the Enslaved · Thomas A. Foster, Rethinking Rufus (2019). Charlotte’s story is literary.'}
import lessons from './lessons.js'
detail(lessons[0][0],v(.429,.815,-48.169),.44,.058,1.16,lessons[0][1],'Charlotte’s education is literary. Primer and slate reconstructed. Context · Encyclopedia Virginia, Literacy and Education of the Enslaved in Virginia.',3.1)
detail(lessons[1][0],v(.033,.822,-48.091),.414,.02,1.074,lessons[1][1],'Fictional instructional volume. Selected text from Ephesians 6:5–6, King James Version. No surviving edition is attributed to Heathrow.',3.1)
export const notes=items

