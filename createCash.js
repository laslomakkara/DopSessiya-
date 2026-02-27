async function main(){
  // технический метод для остановки времени
  const sleep = async (n) => new Promise((resolve) => setTimeout(resolve, n))


  const counter = 0

  function func(){
      return ++counter
  }
  // писть код тут
  function createCash(fn, ttl){
  const state = { cache: undefined, lastCall: undefined }

  return function() {
    const now = Date.now()
    if (state.cache === undefined || now - state.lastCall >= ttl) {
      state.cache = fn()
      state.lastCall = now
    }
    return state.cache
  }
}

  // пример использования
  const myCash = createCash(func, 1000) // функция принимает на ход функцию для вызова, и время через которое значение становится неактуальным

  await sleep(1000)
  console.log(myCash()) // 1
  console.log(myCash()) // 1


  await sleep(3000)
  console.log(myCash()) // 2
  console.log(myCash()) // 2

}

main()