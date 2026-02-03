import ShipmentsController from './ShipmentsController'
import Settings from './Settings'

const Controllers = {
    ShipmentsController: Object.assign(ShipmentsController, ShipmentsController),
    Settings: Object.assign(Settings, Settings),
}

export default Controllers