import sharp from 'sharp'
for (const id of ['range','ledge']) {
  const result=await sharp('public/'+id+'.webp').resize(1440).webp({quality:90,effort:6}).toFile('public/'+id+'-mobile.webp')
  console.log(id,result.size)
}
