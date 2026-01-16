import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';

export default function CustomDrawer(props) {
  const handleLogout = () => {
    props.navigation.replace("Login");   // Go back to Login
  };

  return (
    <DrawerContentScrollView {...props}>
      
      <DrawerItem 
        label="BMI Calculator"
        onPress={() => props.navigation.navigate("BMI Calculator")}
      />

      <DrawerItem 
        label="Currency Converter"
        onPress={() => props.navigation.navigate("Currency Converter")}
      />

      <DrawerItem 
        label="Simple Calculator"
        onPress={() => props.navigation.navigate("Simple Calculator")}
      />

      <DrawerItem 
        label="Scientific Calculator"
        onPress={() => props.navigation.navigate("Scientific Calculator")}
      />

      {/* Logout Button */}
      <DrawerItem 
        label="Logout"
        onPress={handleLogout}
        style={{ marginTop: 20 }}
      />

    </DrawerContentScrollView>
  );
}
