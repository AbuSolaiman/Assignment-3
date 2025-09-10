/** Problem 04 - (Delete / Store) */
var fileName= "#exp.mp4";
//write your code here

if ( fileName.startsWith('#') || fileName.endsWith('.pdf') || fileName.endsWith('.docx'))
{
    console.log("store");
}
else 
{
    console.log("delete");
}