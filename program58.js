function count (str)
{
    let iCnt = 0 ;
    let iCount = 0 ;
    
    for(iCnt = 0 ; iCnt < str.length; iCnt++)   
    {
        if((str.charAt(iCnt) >= 'a') && (str.charAt(iCnt) <= 'z') );
        {
            iCount++;
        }
    }      
    
    console.log(iCount);
}
function main()
{
    let str = "Hello";
    let iRet = 0;

    iRet = count(str);

    console.log(iRet);

    
}

main();


