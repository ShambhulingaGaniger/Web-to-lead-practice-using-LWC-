function beforeSubmit() {
    let outputdate=document.getElementById("Lead Date")
console.log(outputdate.value)    
let formateDate=new Date(outputdate.value).toLocaleDateString('en-US');
outputdate.value=formateDate;
console.log(outputdate.value) 
}