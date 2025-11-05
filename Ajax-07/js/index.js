/**
 * 目标：把所有商品分类“同时”渲染到页面上
 *  1. 获取所有一级分类数据
 *  2. 遍历id，创建获取二级分类请求
 *  3. 合并所有二级分类Promise对象
 *  4. 等待同时成功后，渲染页面
 */
//采用async/await语法
async function getCategory () {
  //1. 获取所有一级分类数据
  const p1 = await axios({
    url: 'https://hmajax.itheima.net/api/category/top'
  }).then(async res => {
    //2. 遍历id，创建获取二级分类请求
    //3. 合并所有二级分类Promise对象
    const pAll = await Promise.all(
      //res.data.data返回的是一个伪数组
      res.data.data.map(i => {
        return axios({
          url: 'https://hmajax.itheima.net/api/category/sub',
          params: {
            id: i.id
          }
        }).then(res => {
          return res.data.data
        })
      })
    )
    //4. 等待同时成功后，渲染页面
    pAll.then(res => {
      console.log(res)
      //一级分类标题
      const item = Object.keys(res).map(k => {
        return res[k].name
      })
      console.log(item)
      //二级分类标题
      const subItem = Object.keys(res).map(k => {
        return res[k].children
      })
      console.log(subItem)
      let div = `<div class="item">`
      //渲染页面
      item.map((i, index) => {
        div += `<h3>${i}</h3> <ul>`
        Object.keys(subItem[index]).map(k => {
          //console.log(subItem[index][k])
          div += `<li>
            <a href="javascript:;">
              <img src=${subItem[index][k].picture} />
              <p>${subItem[index][k].name}</p>
            </a>
          </li>`
        })
        if (index !== item.length - 1) {
          div += `</ul></div><div class="item">`
        } else {
          div += `</ul></div>`
        }
      })
      console.log(div)
      document.querySelector('.sub-list').innerHTML = div
    })
  })
}

getCategory()
