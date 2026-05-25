const User = require('../model/user')
const Op = require('sequelize').Op
const listAll = async (ctx) => {
  //
  const page = parseInt(ctx.query.page) || 1
  const pagesize = parseInt(ctx.query.pagesize) || 10
  const name = ctx.query.name || ''

  // 计算一下这个偏移量
  const offset = (page - 1) * pagesize

  try {
    // 分页查询
    const result = await User.findAndCountAll({
      where: {
        name: {
          [Op.like]: `%${name}%`,
        },
      },
      order: [['createdAt', 'DESC'],['age', 'ASC']],
      limit: pagesize,
      offset: offset,
    })
    ctx.body = {
      code: 200,
      total: result.count,
      data: {
        list: result.rows,
        count: result.count,
      },
      page,
      pagesize,
      msg: 'success',
    }
  } catch (error) {
    const msg = error.errors[0]
    ctx.body = {
      code: 300,
      data: msg.value + msg.message,
    }
  }
}

const create = async (ctx) => {
  const params = ctx.request.body
  try {
    await User.create(params)
    ctx.body = {
      code: 200,
      data: '创建成功',
    }
  } catch (error) {
    const msg = error.errors[0]
    ctx.body = {
      code: 300,
      data: msg.value + msg.message,
    }
  }
  console.log(ctx.request.body)
}
const update = async (ctx) => {
  try {
    // 1. 从请求体里拿到前端传的所有字段
    const { id, name, age, sex, birth, addr } = ctx.request.body

    // 2. 调用 Sequelize 自带的 update 方法更新数据
    const data = await User.update(
      { name, age, sex, birth, addr },
      // 更新条件：只更新 id 匹配的那条数据
      { where: { id } }
    )

    // 3. 更新成功，返回给前端的响应
    ctx.body = {
      code: 200,
      data: '编辑成功',
    }
  } catch (error) {
    // 4. 更新失败，捕获错误并返回
    const msg = error.errors[0]
    ctx.body = {
      code: 300,
      data: msg.value + msg.message,
    }
  }
}
const deleteUser = async (ctx) => {
  try {
    const { id } = ctx.request.body
    await User.destroy({ where: { id } })
    ctx.body = {
      code: 200,
      data: '删除成功',
    }
  } catch (error) {
    const msg = error.errors[0]
    ctx.body = {
      code: 300,
      data: msg.value + msg.message,
    }
  }
}
module.exports = {
  listAll,
  create,
  update,
  deleteUser,
}
