async function getResources(){
    try {
        const response = await fetch("http://localhost:3000/offers")
        return await response.json()
    } catch (error) {
        console.log("Xatolik mana shu yerda ->", error);
    } finally{
        console.log("Fetch tugadi");
    }
}
export default getResources

// async/await - 

// sync - bu bitta klientga qariydi
// async - bu bir nechta klientga qariydi, 
// biza fetchga hech qanday ma'lumt qo'shimcha kiritmasak u get bo'lib ketadi
// xatoni ravshan ko'rsatishimiz uchun async/await da ishlaydigan try/catchdan foydalanaamiz
// xazirgi kunda juda ko'p ishlatiladi