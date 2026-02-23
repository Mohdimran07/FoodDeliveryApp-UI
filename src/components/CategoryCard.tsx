import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { RADIUS, SPACING } from "../theme";
import type { AppColors } from "../theme";
import { makeStyles } from "../utils/makeStyles";

interface Props {
  title: string;
  image: any;
}

const useStyles = makeStyles((colors: AppColors) =>
  StyleSheet.create({
    container: {
      height: 120,
      width: 95,
      borderRadius: RADIUS.md, // use theme radius
      backgroundColor: colors.primary,
      alignItems: "center",
      justifyContent: "center",
    },
    image: {
      width: 60,
      height: 60,
      marginBottom: SPACING.xs,
      resizeMode: "contain",
    },
    text: {
      color: colors.white,
      fontSize: 14,
      fontWeight: "600",
    },
  }),
);

const CategoryCard = ({ title, image }: Props) => {
  const styles = useStyles();
  return (
    <View style={styles.container}>
      <Image source={image} style={styles.image} />
      <Text style={styles.text}>{title}</Text>
    </View>
  );
};

export default CategoryCard;
