function isPrime(n, divisor = 2)
{
    if(n < 2) return false
    if(divisor * divisor > n) return true
    if(n% divisor === 0 ) return false
    return isPrime(n, divisor + 1)
}
function biggerDivision(a,b)
{
    a = Math.abs(a)
    b = Math.abs(b)
    if(a === 0) return b
    if(b === 0) return a
    return biggerDivision(b,a % b)

}
function maxDigit(n)
{
    n = Math.abs(Math.floor(n))
    if(n < 10) return n
    const last  = n % 10
    const restMax = maxDigit(Math.floor(n / 10))
    if (last > restMax)
    {
        return last;
    }
    else
    {
        return restMax;
    }
}
console.log(isPrime(2))
console.log(isPrime(1))
console.log(biggerDivision(48,18))
console.log(maxDigit(39))
