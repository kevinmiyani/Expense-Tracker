import React, { memo, useRef, useState } from 'react';
import { View, StyleSheet, TouchableWithoutFeedback, Text } from 'react-native';
import Svg, { Circle, G, Path, Text as SvgText } from 'react-native-svg';
import { ResponsiveSizeWp, screenWidth } from '../../../helpers/responsive';
import { COLOR } from '../../../helpers/colors';
import { FontFamily } from '../../../helpers/fonts';
import { formateAmount, } from '../../../helpers/helper-functions';

const size = screenWidth * 0.85 - ResponsiveSizeWp(60);
const innerPadding = size * 0.04;

// Helper to convert polar coordinates to cartesian
const polarToCartesian = (cx, cy, radius, angleInDegrees) => {
    const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
    return {
        x: cx + radius * Math.cos(angleInRadians),
        y: cy + radius * Math.sin(angleInRadians),
    };
};

// Describe SVG arc path
const describeArc = (x, y, radius, startAngle, endAngle) => {
    // Reduce angles to create gap
    const adjustedStart = startAngle;
    const adjustedEnd = endAngle;

    const start = polarToCartesian(x, y, radius, adjustedEnd);
    const end = polarToCartesian(x, y, radius, adjustedStart);
    const largeArcFlag = adjustedEnd - adjustedStart <= 180 ? '0' : '1';

    return [
        'M', start.x, start.y,
        'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y,
        'L', x, y,
        'Z',
    ].join(' ');
};

const PieChart = ({
    title,
    data = [],
    showLabels,
    innerRadiusRatio = 0.6
}) => {
    const longPressTimer = useRef(null);

    if (!data?.length) return null;

    const [tooltip, setTooltip] = useState();
    const radius = (size / 2) - innerPadding;
    const cx = radius + innerPadding;
    const cy = radius + innerPadding;

    // Compute total percentage or fallback to total amount
    const totalPercentage = data.reduce((sum, d) => sum + d.percentage, 0) || 100;
    let startAngle = 0;

    const arcs = data.map((d, i) => {
        const sweepAngle = (d.percentage / totalPercentage) * 359.99;
        const endAngle = startAngle + sweepAngle;
        const arcPath = describeArc(cx, cy, radius, startAngle, endAngle);
        const midAngle = startAngle + sweepAngle / 2;
        startAngle = endAngle;
        return { ...d, arcPath, midAngle };
    });

    return (
        <View style={styles.container}>
            <Svg width={size} height={size}>
                <G>
                    {arcs.map((slice, i) => {
                        const { color, arcPath, midAngle, label, amount } = slice;

                        // Label position
                        const labelRadius = radius * 0.75;
                        const { x, y } = polarToCartesian(cx, cy, labelRadius, midAngle);

                        const isActive = tooltip?.label === label;
                        const scale = isActive ? 1.07 : 1;

                        const transform = `
                            translate(${cx}, ${cy})
                            scale(${scale})
                            translate(${-cx}, ${-cy})
                        `;

                        return (
                            <G
                                key={i}
                            >
                                <TouchableWithoutFeedback
                                    onPressIn={() =>
                                        setTooltip({
                                            x,
                                            y,
                                            color,
                                            label,
                                            amount: amount,
                                            percentage: slice.percentage,
                                        })
                                    }
                                    onPressOut={() => {
                                        if (longPressTimer.current)
                                            clearTimeout(longPressTimer.current);
                                        longPressTimer.current = setTimeout(
                                            () => setTooltip(null),
                                            1000
                                        );
                                    }}
                                >
                                    <Path
                                        d={arcPath}
                                        fill={color}
                                        stroke={COLOR.PRIMARY}
                                        strokeWidth={ResponsiveSizeWp(2)}
                                        transform={transform}
                                        strokeLinecap='butt'
                                    />
                                </TouchableWithoutFeedback>

                                {/* Optional percentage label */}
                                {showLabels && slice.percentage > 4 && (
                                    <SvgText
                                        x={x}
                                        y={y}
                                        textAnchor="middle"
                                        fontSize={ResponsiveSizeWp(8)}
                                        fill={COLOR.WHITE}
                                        fontFamily={FontFamily.Bold}
                                    >
                                        {`${Math.round(slice.percentage)}%`}
                                    </SvgText>
                                )}
                            </G>
                        );
                    })}

                    {/* Optional donut center */}
                    {
                        innerRadiusRatio > 0 &&
                        <>
                            <Circle
                                cx={cx}
                                cy={cy}
                                r={radius * innerRadiusRatio}
                                fill={COLOR.PRIMARY}
                            />
                            <Circle
                                cx={cx}
                                cy={cy}
                                r={(radius * innerRadiusRatio) - ResponsiveSizeWp(2)}
                                fill={tooltip?.color || COLOR.PRIMARY}
                            />
                            <Circle
                                cx={cx}
                                cy={cy}
                                r={(radius * innerRadiusRatio) - ResponsiveSizeWp(10)}
                                fill={COLOR.PRIMARY}
                                opacity={0.8}
                            />
                        </>
                    }

                    {/* Tooltip */}
                    {tooltip && (
                        <>
                            <SvgText
                                x={cx}
                                y={cy - ResponsiveSizeWp(3)}
                                textAnchor="middle"
                                fontSize={ResponsiveSizeWp(10)}
                                fill={COLOR.LIGHTGREY_2}
                                fontFamily={FontFamily.Bold}
                            >
                                {tooltip.label}
                            </SvgText>
                            <SvgText
                                x={cx}
                                y={cy + ResponsiveSizeWp(14)}
                                textAnchor="middle"
                                fontSize={ResponsiveSizeWp(13)}
                                fill={COLOR.LIGHTGREY_2}
                                fontFamily={FontFamily.Bold}
                            >
                                {formateAmount(tooltip?.amount || 0)}
                            </SvgText>
                        </>
                    )}
                </G>
            </Svg>
        </View>
    );
};

export default memo(PieChart);

const styles = StyleSheet.create({
    container: {
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: -ResponsiveSizeWp(15),
    },
});
