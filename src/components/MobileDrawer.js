import {
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
} from "@chakra-ui/react";
import React from "react";

const MobileDrawer = () => {
  return (
    <Drawer>
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />
        <DrawerBody></DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default MobileDrawer;
