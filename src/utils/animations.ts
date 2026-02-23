import { Animated, Easing } from "react-native";

/**
 * Reusable animation configurations
 */

// Page transition animations
export const createSlideAnimation = (direction: "left" | "right" | "up" | "down") => {
  const animatedValue = new Animated.Value(direction === "left" || direction === "right" ? 100 : 0);

  const getTransform = () => {
    if (direction === "left") return [{ translateX: animatedValue }];
    if (direction === "right") return [{ translateX: animatedValue }];
    if (direction === "up") return [{ translateY: animatedValue }];
    return [{ translateY: animatedValue }];
  };

  const animate = (toValue: number) => {
    Animated.timing(animatedValue, {
      toValue,
      duration: 300,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  };

  return {
    animatedValue,
    getTransform,
    animate,
  };
};

// Fade in/out animation
export const createFadeAnimation = () => {
  const animatedValue = new Animated.Value(0);

  const fadeIn = (duration = 300) => {
    Animated.timing(animatedValue, {
      toValue: 1,
      duration,
      useNativeDriver: true,
    }).start();
  };

  const fadeOut = (duration = 300) => {
    Animated.timing(animatedValue, {
      toValue: 0,
      duration,
      useNativeDriver: true,
    }).start();
  };

  return {
    animatedValue,
    fadeIn,
    fadeOut,
  };
};

// Scale animation
export const createScaleAnimation = () => {
  const animatedValue = new Animated.Value(0);

  const scaleIn = (duration = 300) => {
    Animated.spring(animatedValue, {
      toValue: 1,
      tension: 100,
      friction: 10,
      useNativeDriver: true,
    }).start();
  };

  const scaleOut = (duration = 300) => {
    Animated.timing(animatedValue, {
      toValue: 0,
      duration,
      useNativeDriver: true,
    }).start();
  };

  return {
    animatedValue,
    scaleIn,
    scaleOut,
    getTransform: () => [{ scale: animatedValue }],
  };
};

// Bounce animation
export const createBounceAnimation = () => {
  const animatedValue = new Animated.Value(0);

  const bounce = () => {
    Animated.sequence([
      Animated.timing(animatedValue, {
        toValue: -10,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(animatedValue, {
        toValue: 0,
        tension: 100,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return {
    animatedValue,
    bounce,
    getTransform: () => [{ translateY: animatedValue }],
  };
};

// Rotation animation
export const createRotationAnimation = () => {
  const animatedValue = new Animated.Value(0);

  const spin = () => {
    Animated.loop(
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  };

  const stop = () => {
    animatedValue.setValue(0);
  };

  const rotation = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return {
    animatedValue,
    spin,
    stop,
    getTransform: () => [{ rotate: rotation }],
  };
};
