

const Customers = require('../Model/customers.js');
const { Op } = require('sequelize');
const customers_DB = async (req, res) => {
  // //resreBUILDres
  // try {
  //   const customers = Customers.build({
  //     id: 16,
  //     name: 'Jose francisco',
  //     email: 'francisguitt22209@gmail.com',
  //     cpf: '60478965544',
  //     address: 'Rua Cilene 295 pq dos camargos ',
  //     city: 'Barueri',
  //     birthday: 1993 - 04 - 22,
  //     state: 'SP'
  //   });
  //   // await customers.save();//COMANDO PARA SALVAR NO BANCO 

  // } catch (error) {
  //   console.log('error', error)
  // }

  // await customers.save();//COMANDO PARA SALVAR NO BANCO 

  //CREATE
  // const customers = await Customers.create({
  //    id:16,
  //   name: 'Jose francisco',
  //   email: 'francisguitt22209@gmail.com',
  //   cpf: '60478965544',
  //   address: 'Rua Cilene 295 pq dos camargos ',
  //   city: 'Barueri',
  //   birthday: 1993 - 04 - 22,
  //   state: 'SP'
  // })

  const allCustomers = await Customers.findAll({});

  // res.render('pages/customers', {
  //   allCustomers: allCustomers

  // })
  res.json({ allCustomers })

}


module.exports = customers_DB;