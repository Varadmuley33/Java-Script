function Factorial(No)
{
    iFact = 1;
   
    while(No != 0)
    {
        iFact = iFact * No;
        No--;
    }
   
    return iFact;

}

function main()
{
    let iValue = 20;
    let iRet = 0;

    iRet = Factorial(iValue);

    console.log(`Factorial of ${iValue} is ${iRet}`);    // Imporan (`) he use kela 
}

main();


