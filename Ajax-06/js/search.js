// 控制搜索列表，显示/隐藏
const searchList = document.querySelector('.search-list')
/* 目标2：城市查询 */
// 2.1 显示搜索列表
const search = _.debounce(function () {
  if (this.value.trim() === '') {
    searchList.classList.remove('show')
  }
  console.log(this.value)
  searchList.classList.add('show')
  myAxios({
    url: 'https://hmajax.itheima.net/api/weather/city',
    params: {
      city: this.value
    }
  }).then(res => {
    console.log(res)
    const li = res.data
      .map(i => {
        return `<li class="city-item" data-code='${i.code}'>${i.name}</li>`
      })
      .join('')
    document.querySelector('.search-list').innerHTML = li
  })
}, 500)
// 输入框内容改变时，有城市关键字出现列表，没有则不出现列表
document.querySelector('.search-city').addEventListener('input', search)
// 输入框失焦，隐藏搜索列表
document.querySelector('.search-city').addEventListener('blur', e => {
  // 延迟消失，保证点击获取到城市code后，再隐藏下拉列表
  setTimeout(() => {
    // 点击获取到城市code后，隐藏下拉列表
    document.querySelector('.search-list').addEventListener('click', e => {
      if (!e.target.classList.contains('city-item')) {
        return
      }
      const code = e.target.dataset.code
      getWeatherData(code)
      // 点击获取到城市code后，隐藏下拉列表
      document.querySelector('.search-list').classList.remove('show')
      document.querySelector('.search-city').value = ''
    })
  }, 500)
})
// 输入框聚焦，显示搜索列表
document.querySelector('.search-city').addEventListener('focus', e => {
  if (e.target.value.length > 0) {
    searchList.classList.add('show')
  }
})
