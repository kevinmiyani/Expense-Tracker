import React, { memo, useEffect, useRef, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import Svg, { Rect, Text as SvgText, Line } from 'react-native-svg';
import { ResponsiveSizeWp } from '../../../helpers/responsive';
import { COLOR } from '../../../helpers/colors';
import { FontFamily } from '../../../helpers/fonts';
import { formateAmount, formattedNumber } from '../../../helpers/helper-functions';
import { currencySymbol } from '../../../helpers/strings';

const BarChart = ({
    data = [],
    xAxisField = 'day',
    yAxisField = 'value1',
    xAxisStrokeVisible,
    yAxisStrokeVisible,
    groupWidth = ResponsiveSizeWp(70),
    barWidth = ResponsiveSizeWp(13),
}) => {
    if (!data?.length) return null;

    const scrollRef = useRef();
    const longPressTimer = useRef(null);
    const [tooltip, setTooltip] = useState(null);
    const [paddingLeft, setPaddingLeft] = useState(ResponsiveSizeWp(40));
    const [dimensions, setDimensions] = useState({ height: 0, width: 0 });

    const { width, height } = dimensions;
    const padding = {
        top: ResponsiveSizeWp(20),
        right: ResponsiveSizeWp(10),
        bottom: ResponsiveSizeWp(30),
        left: paddingLeft,
    };
    const innerHeight = Math.max(height - padding.top - padding.bottom, 0);

    const maxY = Math.max(...data.map(d => d[yAxisField] || 0), 1);
    const contentWidth = data.length * groupWidth + padding.right;

    // Reset scroll on data change
    useEffect(() => {
        scrollRef.current?.scrollTo({ x: 0, animated: true });
    }, [data]);

    // Adjust Y-axis label padding dynamically
    useEffect(() => {
        const sampleValues = Array.from({ length: 6 }).map(
            (_, i) => ` ${currencySymbol}${formattedNumber(Math.round(maxY - (maxY / 5) * i))}`
        );
        const fontSize = ResponsiveSizeWp(10);
        const maxTextLength = Math.max(...sampleValues.map(v => v.length));
        const approxWidth = fontSize * (maxTextLength * 0.6);
        setPaddingLeft(approxWidth);
    }, [maxY]);

    return (
        <View
            style={[styles.container, { left: -paddingLeft / 5 }]}
            onLayout={e =>
                setDimensions({
                    height: e.nativeEvent.layout.height,
                    width: e.nativeEvent.layout.width,
                })
            }
        >
            {width > 0 && height > 0 && (
                <View style={{ flexDirection: 'row' }}>
                    {/* Fixed Y Axis */}
                    <View style={{ width: padding.left }}>
                        <Svg width={padding.left} height={height}>
                            {Array.from({ length: 6 }).map((_, i) => {
                                const y = padding.top + (innerHeight / 5) * i;
                                const value = Math.round(maxY - (maxY / 5) * i);
                                return (
                                    <SvgText
                                        key={i}
                                        x={padding.left - ResponsiveSizeWp(5)}
                                        y={y + ResponsiveSizeWp(3)}
                                        textAnchor="end"
                                        fontSize={ResponsiveSizeWp(10)}
                                        fill={COLOR.LIGHTGREY_2}
                                        fontFamily={FontFamily.SemiBold}
                                    >
                                        {`${currencySymbol}${formattedNumber(value)}`}
                                    </SvgText>
                                );
                            })}
                        </Svg>
                    </View>

                    {/* Scrollable chart */}
                    <ScrollView
                        ref={scrollRef}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        bounces={false}
                        style={{ flex: 1 }}
                        contentContainerStyle={{ width: contentWidth }}
                    >
                        <Svg width={contentWidth} height={height}>
                            {/* Y Grid */}
                            {Array.from({ length: 6 }).map((_, i) => {
                                const y = padding.top + (innerHeight / 5) * i;
                                return (
                                    <Line
                                        key={i}
                                        x1={0}
                                        x2={contentWidth}
                                        y1={y}
                                        y2={y}
                                        stroke={COLOR.LIGHTGREY}
                                        strokeWidth={yAxisStrokeVisible ? 0.5 : 0}
                                        opacity={0.2}
                                    />
                                );
                            })}

                            {/* Bars */}
                            {data.map((d, i) => {
                                const val = d[yAxisField] || 0;
                                const barHeight = (val / maxY) * innerHeight;
                                const groupCenter = i * groupWidth + groupWidth / 2;
                                const x = groupCenter - barWidth / 2;
                                const y = padding.top + (innerHeight - barHeight);
                                const color = COLOR.TOMETO_LIGHT;

                                return (
                                    <React.Fragment key={i}>
                                        {/* Bar */}
                                        <Rect
                                            x={x}
                                            y={y}
                                            width={barWidth}
                                            height={barHeight}
                                            rx={ResponsiveSizeWp(5)}
                                            ry={ResponsiveSizeWp(5)}
                                            fill={color}
                                        />

                                        {/* Touchable area for tooltip */}
                                        <Rect
                                            x={x - ResponsiveSizeWp(5)}
                                            y={padding.top}
                                            width={barWidth + ResponsiveSizeWp(10)}
                                            height={innerHeight}
                                            fill={COLOR.TRANSPARANT}
                                            onPressIn={() =>
                                                setTooltip({ x: x + barWidth / 2, y, value: val, color })
                                            }
                                            onPressOut={() => {
                                                if (longPressTimer.current)
                                                    clearTimeout(longPressTimer.current);
                                                longPressTimer.current = setTimeout(
                                                    () => setTooltip(null),
                                                    1000
                                                );
                                            }}
                                        />
                                    </React.Fragment>
                                );
                            })}

                            {/* Tooltip */}
                            {tooltip && (
                                <SvgText
                                    x={tooltip.x}
                                    y={tooltip.y - ResponsiveSizeWp(8)}
                                    textAnchor="middle"
                                    fontSize={ResponsiveSizeWp(10)}
                                    fill={tooltip.color}
                                    fontFamily={FontFamily.Bold}
                                >
                                    {formateAmount(tooltip.value || 0)}
                                </SvgText>
                            )}

                            {/* X Axis */}
                            <Line
                                x1={0}
                                y1={padding.top + innerHeight}
                                x2={contentWidth}
                                y2={padding.top + innerHeight}
                                stroke={COLOR.LIGHTGREY}
                                strokeWidth={xAxisStrokeVisible ? 0.5 : 0}
                                opacity={0.3}
                            />

                            {/* X Labels */}
                            {data.map((d, i) => {
                                const x = (i * groupWidth) + (groupWidth / 2);
                                return (
                                    <SvgText
                                        key={i}
                                        x={x}
                                        y={height - padding.bottom / 2}
                                        textAnchor="middle"
                                        fontSize={ResponsiveSizeWp(10)}
                                        fill={COLOR.LIGHTGREY_2}
                                        fontFamily={FontFamily.SemiBold}
                                    >
                                        {d[xAxisField]}
                                    </SvgText>
                                );
                            })}
                        </Svg>
                    </ScrollView>
                </View>
            )}
        </View>
    );
};

export default memo(BarChart);

const styles = StyleSheet.create({
    container: {
        width: '102%',
        alignSelf: 'center',
        aspectRatio: 1.5 / 1,
    },
});
