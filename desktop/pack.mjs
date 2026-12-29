import {packager} from '@electron/packager';
const [,,dir,out,platform]=process.argv;
const r=await packager({dir,out,platform,arch:'x64',overwrite:true,asar:false,prune:false,icon:dir+'/icon.ico',
  name:'Bezdna',executableName:'Bezdna',appCopyright:'ИП DIGITALE',win32metadata:{CompanyName:'ИП DIGITALE',FileDescription:'Бездна',ProductName:'Бездна'}});
console.log(r.join('\n'));
