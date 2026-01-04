import React, { memo, useEffect, useMemo, useRef, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import Svg, { Rect, Text as SvgText, Line } from 'react-native-svg';
import { ResponsiveSizeWp } from '../../../helpers/responsive';
import { COLOR } from '../../../helpers/colors';
import { FontFamily } from '../../../helpers/fonts';
import { formateAmount, formattedNumber } from '../../../helpers/helper-functions';
import { currencySymbol } from '../../../helpers/strings';

const MultibarChart = ({
    data = [],
    lineIndicatiors = [{ color: COLOR.SECONDARY_LIGHT }, { color: COLOR.TOMETO_LIGHT }],
    xAxisField = 'day',
    yAxisFields = ['value1', 'value2'],
    xAxisStrokeVisible,
    groupWidth = ResponsiveSizeWp(60),
    barWidth = ResponsiveSizeWp(13),
    yAxisStrokeVisible,
}) => {
    if (!data?.length) return null;

    const scrollRef = useRef();
    const longPressTimer = useRef('');

    const [tooltip, setTooltip] = useState(null);
    const [paddingLeft, setPaddingLeft] = useState(ResponsiveSizeWp(40));
    const [dimensions, setDimensions] = useState({ height: 0, width: 0 });
    const { width, height } = useMemo(() => dimensions || {}, [dimensions]);


    const padding = {
        top: ResponsiveSizeWp(20),
        right: ResponsiveSizeWp(10),
        bottom: ResponsiveSizeWp(30),
        left: paddingLeft,
    };
    const innerHeight = height - padding.top - padding.bottom;

    const maxY = Math.max(...data.flatMap(d => yAxisFields.map(f => d[f] || 0)), 1);
    const contentWidth = data.length * groupWidth + padding.right;

    useEffect(() => {
        scrollRef?.current?.scrollTo({ x: 0, animated: true });
    }, [data]);

    useEffect(() => {
        // Estimate widest Y label text (₹ + formattedNumber(maxY))
        const sampleValues = Array.from({ length: 6 }).map((_, i) => ` ${currencySymbol}${formattedNumber(Math.round(maxY - (maxY / 5) * i))}`);

        // Approximate text width based on font size
        const fontSize = ResponsiveSizeWp(10);
        const maxTextLength = Math.max(...sampleValues.map(v => v.length));
        const approxWidth = fontSize * (maxTextLength * 0.6); // approx width per character

        setPaddingLeft(approxWidth); // + some breathing room
    }, [maxY]);

    return (
        <View
            style={styles.container}
            onLayout={e =>
                setDimensions({
                    height: e.nativeEvent.layout.height,
                    width: e.nativeEvent.layout.width,
                })
            }
        >
            {width > 0 && height > 0 && (
                <View style={{ flexDirection: 'row', }}>
                    {/* Fixed Y Axis */}
                    <View style={{ width: padding.left }}>
                        <Svg width={padding.left} height={height + ResponsiveSizeWp(10)} style={{ position: 'absolute', left: 0 }}>
                            {Array.from({ length: 6 }).map((_, i) => {
                                const y = padding.top + (innerHeight / 5) * i;
                                const value = Math.round(maxY - (maxY / 5) * i);
                                return (
                                    <SvgText
                                        key={i}
                                        x={padding.left - ResponsiveSizeWp(5)}
                                        y={y + 4}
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

                    {/* Scrollable chart area */}
                    <ScrollView
                        ref={scrollRef}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={{ flex: 1, marginRight: ResponsiveSizeWp(10), }}
                        contentContainerStyle={{ width: contentWidth }}
                        bounces={false}
                    >
                        <Svg width={contentWidth} height={height + ResponsiveSizeWp(10)}>
                            {/* Y Grid */}
                            {Array.from({ length: 6 }).map((_, i) => {
                                const y = padding.top + (innerHeight / 5) * i;
                                return (
                                    <Line
                                        key={i}
                                        y1={y}
                                        x2={contentWidth}
                                        y2={y}
                                        opacity={0.2}
                                        stroke={COLOR.LIGHTGREY}
                                        strokeWidth={yAxisStrokeVisible ? 0.5 : 0}
                                    />
                                );
                            })}

                            {/* Bars */}
                            {data?.map((d, i) => {
                                const totalBars = yAxisFields.length;
                                const groupCenter = i * groupWidth + groupWidth / totalBars;
                                const totalBarWidth =
                                    totalBars * barWidth + (totalBars - 1) * barWidth * 0.3;
                                const startX = groupCenter - totalBarWidth / 2;

                                return yAxisFields.map((field, j) => {
                                    const val = d[field] || 0;
                                    const barHeight = (val / maxY) * innerHeight;
                                    const x = startX + j * (barWidth + barWidth * 0.3);
                                    const y = padding.top + (innerHeight - barHeight);
                                    const color = lineIndicatiors[j]?.color || 'grey';
                                    return (
                                        <React.Fragment key={`${i}-${j}`}>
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
                                            <Rect
                                                x={x - ResponsiveSizeWp(5)}
                                                y={padding.bottom - padding.top}
                                                width={barWidth + ResponsiveSizeWp(10)}
                                                height={innerHeight + padding.top}
                                                fill={COLOR.TRANSPARANT}
                                                onPressIn={() => { setTooltip({ x: x + barWidth / 2, y, value: val, color: color }); }}
                                                onPressOut={() => {
                                                    if (longPressTimer.current) { clearTimeout(longPressTimer.current); }
                                                    longPressTimer.current = setTimeout(() => setTooltip(null), 1000);
                                                }}
                                            />
                                        </React.Fragment>
                                    );
                                });
                            })}

                            {/* Tooltip */}
                            {tooltip && (
                                <SvgText
                                    x={tooltip.x}
                                    y={tooltip.y - ResponsiveSizeWp(5)}
                                    textAnchor="middle"
                                    fontSize={ResponsiveSizeWp(10)}
                                    fill={tooltip.color}
                                    fontFamily={FontFamily.Bold}
                                >
                                    {formateAmount(tooltip.value || 0)}
                                </SvgText>
                            )}

                            {/* X axis */}
                            <Line
                                x1={0}
                                y1={padding.top + innerHeight}
                                x2={contentWidth}
                                y2={padding.top + innerHeight}
                                stroke={COLOR.LIGHTGREY}
                                opacity={0.2}
                                strokeWidth={xAxisStrokeVisible ? 0.5 : 0}
                            />

                            {/* X Labels */}
                            {data?.map((d, i) => {
                                const x = i * groupWidth + groupWidth / 2;
                                return (
                                    <SvgText
                                        key={i}
                                        x={x}
                                        y={height - padding.bottom / 3}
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

export default memo(MultibarChart);

const styles = StyleSheet.create({
    container: {
        width: '105%',
        alignSelf: 'center',
        aspectRatio: 1.7 / 1,
        marginVertical: -ResponsiveSizeWp(10),
    },
});
