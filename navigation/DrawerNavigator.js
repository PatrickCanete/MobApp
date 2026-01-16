import { createDrawerNavigator } from '@react-navigation/drawer';
import BmiCalculatorScreen from '../screens/BmiCalculatorScreen';
import SimpleCalculatorScreen from '../screens/SimpleCalculatorScreen';
import CustomDrawer from './CustomDrawer';
import ScientificCalculatorScreen from '../screens/ScientficCalculatorScreen';
import CurrencyConverterScreen from '../screens/CurrencyConverterScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator drawerContent={(props) => <CustomDrawer {...props} />}>
      <Drawer.Screen name="BMI Calculator" component={BmiCalculatorScreen} />
      <Drawer.Screen name="Currency Converter" component={CurrencyConverterScreen} />
      <Drawer.Screen name="Simple Calculator" component={SimpleCalculatorScreen} />
      <Drawer.Screen name="Scientific Calculator" component={ScientificCalculatorScreen} />
    </Drawer.Navigator>
  );
}
