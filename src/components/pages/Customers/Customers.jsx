import Header from '../../layout/header/Header'
import SelectRow from '../Dashboard/components/SelectRow/SelectRow'
import CustomersCards from './components/CustomersCards/CustomersCards'
import CustomersTable from './components/CustomersTable/CustomersTable'

export default function Customers() {
  return (
    <div>
      <Header></Header>
      <div className='container-fluid'>
        <div className='row'>
          <div className='col-12 col-lg-10 offset-lg-2 mt-3'>
            <div className='mb-3'><SelectRow h2="Customers" span="View and manage your customer relationships" showSelect={false} ></SelectRow></div>
            <CustomersCards></CustomersCards>
            <div className='mt-4'>
              <CustomersTable></CustomersTable>
            </div>
          </div>
        </div>
      </div>
      
    </div>
    
  )
}
