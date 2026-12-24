import sharp from 'sharp'
for (const id of ['range','ledge']) {
  const result=await sharp('public/'+id+'.webp').resize(1440).webp({quality:90,effort:6}).toFile('public/'+id+'-mobile.webp')
  console.log(id,result.size)
  const laptop=await sharp('public/'+id+'.webp').resize(1920).webp({quality:92,effort:6}).toFile('public/'+id+'-1920.webp')
  console.log(id+'-1920',laptop.size)
}
