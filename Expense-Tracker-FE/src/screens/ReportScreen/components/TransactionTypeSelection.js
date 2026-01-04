import { Animated, StyleSheet, TouchableOpacity, } from 'react-native'
import React, { memo, } from 'react'
import { ResponsiveSizeWp, screenWidth } from '../../../helpers/responsive'
import { COLOR } from '../../../helpers/colors'
import VectorIcons from '../../../helpers/vector-icons'

const BUTTON_HEIGHT = ResponsiveSizeWp(28);
const BUTTON_WIDTH = ResponsiveSizeWp(32);
const BORDER_WIDTH = ResponsiveSizeWp(1);

const TransactionTypeSelection = ({
  postion,
  onChange = () => { },
}) => {

  const inputRange = [0, screenWidth];

  return (
    <Animated.View style={[styles.container, {
      borderColor: postion.interpolate({
        inputRange,
        outputRange: [COLOR.RED, COLOR.GREEN],
      }),
    }]}>
      <TouchableOpacity
        style={styles.button}
        onPress={() => { onChange(0) }}
        activeOpacity={1}
      >
        <VectorIcons.FontAwesome6
          name='arrow-up'
          color={COLOR.WHITE}
          size={ResponsiveSizeWp(11)}
        />
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() => { onChange(screenWidth) }}
        activeOpacity={1}
      >
        <VectorIcons.FontAwesome6
          name='arrow-down'
          color={COLOR.WHITE}
          size={ResponsiveSizeWp(11)}
        />
      </TouchableOpacity>

      <Animated.View
        style={[styles.indicator, {
          backgroundColor: postion.interpolate({
            inputRange,
            outputRange: [COLOR.RED, COLOR.GREEN],
          }),
          transform: [{
            translateX: postion.interpolate({
              inputRange,
              outputRange: [-BORDER_WIDTH, BUTTON_WIDTH - BORDER_WIDTH],
            }),
          }]
        }]}
      />
    </Animated.View>
  )
}

export default memo(TransactionTypeSelection)

const styles = StyleSheet.create({
  container: {
    height: BUTTON_HEIGHT + BORDER_WIDTH * 2,
    borderWidth: BORDER_WIDTH,
    borderColor: COLOR.LIGHTGREY,
    borderRadius: ResponsiveSizeWp(13),
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    height: '100%',
    width: BUTTON_WIDTH,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  indicator: {
    height: BUTTON_HEIGHT + BORDER_WIDTH * 2,
    width: BUTTON_WIDTH + BORDER_WIDTH * 2,
    position: 'absolute',
    backgroundColor: COLOR.PRIMARY,
    borderRadius: ResponsiveSizeWp(13) - BORDER_WIDTH,
  },
})