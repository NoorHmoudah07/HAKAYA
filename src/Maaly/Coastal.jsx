import CityPage from './components/CityPage'

function Coastal({ onNavigate }) {
    return (
        <CityPage
            cityId="coastal-cities"
            onNavigate={onNavigate}
        />
    )
}

export default Coastal