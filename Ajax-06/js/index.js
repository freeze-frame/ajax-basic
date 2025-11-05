/**
 * 目标1：默认显示-北京市天气
 *  1.1 获取北京市天气数据
 *  1.2 数据展示到页面
 */
//设置默认城市北京的code
const deset = '110100'
// 1.1 获取北京市天气数据
function getWeatherData (code) {
  myAxios({
    url: 'https://hmajax.itheima.net/api/weather',
    params: {
      city: code
    }
  }).then(res => {
    console.log(res.data)
    // 1.2 数据展示到页面
    //遍历res.data伪数组
    Object.keys(res.data).forEach(key => {
      const re = res.data[key]
      //当key为todayWeather时，遍历其伪数组
      if (key === 'todayWeather') {
        Object.keys(re).forEach(i => {
          const eel = document.querySelector(`.${i}`)
          console.log(eel)
          eel.innerHTML = re[i]
        })
      }
      //当key为dayForecast时，遍历其伪数组
      else if (key === 'dayForecast') {
        //生成li标签字符串
        const li = res.data[key]
          .map(item => {
            return `<li class="item">
          <div class="date-box">
            <span class="dateFormat">${item.dateFormat}</span>
            <span class="date">${item.date}</span>
          </div>
          <img src="${item.weatherImg}" alt="" class="weatherImg">
          <span class="weather">${item.weather}</span>
          <div class="temp">
            <span class="temNight">${item.temNight}</span>-
            <span class="temDay">${item.temDay}</span>
            <span>℃</span>
          </div>
          <div class="wind">
            <span class="windDirection">${item.windDirection}</span>
            <span class="windPower">&lt;${item.windPower}</span>
          </div>
        </li>`
          })
          .join('')
        //将li标签字符串插入到页面中
        const el = document.querySelector('.week-wrap')
        el.innerHTML = li
      } else {
        //当key不为todayWeather和dayForecast时，直接展示到页面中
        const el = document.querySelector(`.${key}`)
        el.innerHTML = res.data[key]
      }
    })
  })
}
//默认显示北京市天气
getWeatherData(deset)
