/*
一、获取图书列表
   1.获取数据
   2.渲染图书列表
*/
/* 定义变量 保存外号 方便后续使用 */
const creator = '西蓝花'
/* 定义函数 获取图书列表  */
function getBook () {
  axios({
    url: 'http://hmajax.itheima.net/api/books',
    params: {
      creator
    }
  }).then(res => {
    // console.log(res.data.data)
    /* 渲染图书列表 */
    /* array->map->htmlArr->join->htmlStr */
    /* 注意，此处为是实现删除和编辑功能设置了其父元素的自定义属性data-id，用于存储图书id */
    const htmlArr = res.data.data.map((item, index) => {
      return `<tr>
                <td>${++index}</td>
                <td>${item.bookname}</td>
                <td>${item.author}</td>
                <td>${item.publisher}</td>
                <td data-id="${item.id}">
                  <button type="button" class="del" style="border: none;">删除</button>
                  <button type="button" class="edit" style="border: none;">编辑</button>
               </td>
             </tr>`
    })
    // console.log(htmlArr)
    htmlStr = htmlArr.join('')
    // console.log(htmlStr)
    document.querySelector('.list').innerHTML = htmlStr
  })
}

/* 默认执行一次 获取初始图书列表 */
getBook()

/* 二、新增图书
    1.创建bootstrap弹框，并绑定弹框
    2.增加图书，获取表单数据
    3.通过axios发送增加请求
    4.关闭弹框
*/
//引入bootstrapjs弹框
//创建弹框
const modalDom = document.querySelector('.add-modal')
const add_modal = new bootstrap.Modal(modalDom)
//绑定弹框
document.querySelector('.plus-btn').addEventListener('click', () => {
  //显示弹框
  add_modal.show()
})
document.querySelector('.add-btn').addEventListener('click', () => {
  //to-do对数据进行处理
  const data = serialize(document.querySelector('.add-form'), {
    hash: true,
    empty: true
  })
  // console.log(data)
  // console.log('test')
  //通过axios发送请求
  axios({
    url: 'http://hmajax.itheima.net/api/books',
    method: 'post',
    data: {
      ...data,
      creator
    }
  }).then(res => {
    // console.log(res)
    //关闭弹框
    add_modal.hide()
    //刷新列表
    getBook()
  })
})

/* 三、删除图书
   1.为删除按钮绑定事件（事件委托）
   2.获取图书id
   3.通过axios发送删除请求
   4.刷新列表
*/
/* 定义函数查询图书id */
function getId (creator, bookname) {}
//删除图书
//1.绑定事件-事件委托
document.querySelector('.list').addEventListener('click', e => {
  //判断是否点击了删除按钮
  //通过事件参数获取触发事件的元素
  //取非减少代码的嵌套
  if (!e.target.classList.contains('del')) {
    return
  }
  //获取保存在删除元素父元素上的自定义属性data-id的值
  // const id = e.target.parentNode.getAttribute('data-id')
  const { id } = e.target.parentNode.dataset
  //发送删除请求
  axios({
    url: `http://hmajax.itheima.net/api/books/${id}`,
    method: 'delete'
  }).then(res => {
    // console.log('4...' + res)
    //刷新列表
    getBook()
  })
})

/* 四、编辑图书
   1.为编辑按钮绑定事件（事件委托）
   2.获取图书id
   3.通过弹框展示图书详情（获取表单数据）
   4.修改图书的数据
   5.通过axios发送获取请求
   6.刷新列表 */
// //创建编辑弹框
// const modalEditDom = document.querySelector('.edit-modal')
// const modalEdit = new bootstrap.Modal(modalEditDom)
// //为编辑按钮绑定编辑弹框
// document.querySelector('.edit').addEventListener('click', () => {
//   //展示弹框
//   modalEdit.show()
// })
//编辑图书
document.querySelector('.list').addEventListener('click', e => {
  if (!e.target.classList.contains('edit')) {
    return
  }
  //创建弹框
  const modalEditDom = document.querySelector('.edit-modal')
  const modalEdit = new bootstrap.Modal(modalEditDom)
  //展示弹框
  modalEdit.show()
  console.log('点了编辑')
  //获取图书id
  const { id } = e.target.parentNode.dataset
  let bookdata = {}
  //获取图书详情
  axios({
    url: `http://hmajax.itheima.net/api/books/${id}`
  }).then(res => {
    bookdata = res.data.data
    console.log(bookdata)
    //为表单绑定数据
    /*  document.querySelector('.edit-form .id').value = bookdata.id
    document.querySelector('.edit-form .bookname').value = bookdata.bookname
    document.querySelector('.edit-form .author').value = bookdata.author
    document.querySelector('.edit-form .publisher').value = bookdata.publisher */
    //通过Object.keys获取对象属性名,forEach遍历属性名,通过querySelector获取元素,设置value值
    Object.keys(bookdata).forEach(element => {
      document.querySelector(`.edit-form .${element}`).value = bookdata[element]
    })
  })
  //为修改按钮绑定事件
  document
    .querySelector('.edit-form')
    .querySelector('.edit-btn')
    .addEventListener('click', () => {
      //获取表单数据
      const data = serialize(document.querySelector('.edit-form'), {
        hash: true,
        empty: true
      })
      console.log(data)
      //发送修改请求
      axios({
        url: `http://hmajax.itheima.net/api/books/${id}`,
        method: 'put',
        data: {
          ...data,
          creator
        }
      }).then(res => {
        // console.log(res)
        //关闭弹框
        modalEdit.hide()
        //刷新列表
        getBook()
      })
    })
})
