import { useEffect, useState } from "react";
import { View, Text, Modal, TouchableOpacity, FlatList } from "react-native";
import Svg, { Polyline } from "react-native-svg";
import { WEEK, MONTHS } from "../utils/constants";

interface DatePickerProps {
  modalBackdropColor?: string;
  modalVisible: boolean;
  onClose?: () => void;
  onApply?: (date: number) => void;
  containerStyle?: any;
  primaryColor?: string;
  secondaryColor?: string;
  selectedColor?: string;
  selectedTextColor?: string;
  buttonStyle?: any;
  headerStyles?: any;
}

const DatePicker = ({
  modalBackdropColor,
  modalVisible,
  onClose,
  onApply,
  containerStyle,
  primaryColor = "black",
  secondaryColor = "#ccc",
  selectedColor = "black",
  selectedTextColor = "white",
  buttonStyle,
  headerStyles
}: DatePickerProps) => {

  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState(new Date().getDate());
  const [prevMonthCnt, setPrevMonthCnt] = useState(0);
  const [selected, setSelected] = useState(0);
  const [currMonthDaysCnt, setCurrMonthDaysCnt] = useState(0);
  
  const [totalDays, setTotalDays] = useState<number[]>([]);
  const [showYearPicker, setShowYearPicker] = useState(false);

  useEffect(() => {
    const previousMonth = selectedMonth == 1 ? 11 : selectedMonth - 1;
    const previousYear = selectedMonth == 1 ? selectedYear : selectedYear - 1;
    let previousMonthTotalDays = new Date(previousYear, previousMonth + 1, 0).getDate();
    const totalDays = new Date(selectedYear, selectedMonth + 1, 0).getDate();
    const firstDay = new Date(selectedYear, selectedMonth, 1).getDay();
    const today = new Date().getDate();
    setPrevMonthCnt(firstDay);

    let prevMonthArr = [];
    for(let i = 0; i < firstDay; i++) {
      prevMonthArr.unshift(previousMonthTotalDays--);
    }

    let monthDays = Array.from({ length: totalDays }, (_, i) => i + 1);
    let todaysIndex = monthDays.indexOf(today);
    let allDays = [...prevMonthArr, ...monthDays];
    setSelected(todaysIndex + prevMonthArr.length)
    const selectedDateValue = allDays[todaysIndex + prevMonthArr.length];
    if (selectedDateValue !== undefined) {
      setSelectedDate(selectedDateValue);
    }
    setCurrMonthDaysCnt(allDays.length);
    let i = 1;
    while (allDays.length < 42) {
      allDays.push(i++);
    }
    setTotalDays(allDays);

  }, [selectedMonth, selectedYear]);

  const onDateApply = () => {
    let finalDate = new Date().setDate(selectedDate);
    finalDate = new Date(finalDate).setFullYear(selectedYear);
    finalDate = new Date(finalDate).setMonth(selectedMonth);
    if (onApply) onApply(finalDate);
    if (onClose) onClose();
  }

  const selectDate = (index: number) => {
    if (!(prevMonthCnt <= index && index < currMonthDaysCnt)) return;
    setSelected(index);
    const dayValue = totalDays[index];
    if (dayValue !== undefined) {
      setSelectedDate(dayValue);
    }
  }

  const updateYear = (moveAhead = false) => {
    setSelectedYear(moveAhead ? selectedYear + 1 : selectedYear - 1)
  }

  const updateMonth = (moveAhead = false) => {
    if (moveAhead) {
      if (selectedMonth == 11) {
        setSelectedMonth(0);
        setSelectedYear(selectedYear + 1);
      } else {
        setSelectedMonth(selectedMonth + 1);
      }
    } else {
      if (selectedMonth == 0) {
        setSelectedMonth(11);
        setSelectedYear(selectedYear - 1);
      } else {
        setSelectedMonth(selectedMonth - 1);
      }
    }
  }

  return (
    <Modal
      animationType="fade"
      transparent={true}
      backdropColor={modalBackdropColor}
      visible={modalVisible}
      onRequestClose={() => {
        if (onClose) onClose();
      }}>
      <TouchableOpacity activeOpacity={1} onPress={onClose} style={{ alignItems: "center", flex: 1, justifyContent: "center", padding: 16 }}>
        <TouchableOpacity activeOpacity={1} style={[{ backgroundColor: "white", width: "100%", borderRadius: 16, overflow: "hidden" }, containerStyle]} onPress={() => {}}>
          <View style={{ padding: 16 }}>
            <Text style={[{ color: primaryColor }, headerStyles]}>Select Date</Text>
            <View style={{ flexDirection: "row", justifyContent: "space-evenly", alignItems: "center", marginHorizontal: 30, marginVertical: 8, marginBottom: 0, marginTop: 16 }}>
              <TouchableOpacity onPress={() => updateYear(false)} style={{ borderWidth: 0.4, borderRadius: 6, padding: 2, borderColor: secondaryColor, justifyContent: 'center', alignItems: 'center' }}>
                <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={primaryColor} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <Polyline points="11 17 6 12 11 7" />
                  <Polyline points="18 17 13 12 18 7" />
                </Svg>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => updateMonth(false)} style={{ borderWidth: 0.4, borderRadius: 6, padding: 2, borderColor: secondaryColor, justifyContent: 'center', alignItems: 'center' }}>
                <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={primaryColor} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <Polyline points="15 18 9 12 15 6" />
                </Svg>
              </TouchableOpacity>

              <TouchableOpacity activeOpacity={1} onPress={() => setShowYearPicker(true)}>
                <Text style={{ color: primaryColor }}>{MONTHS[selectedMonth]} {selectedYear}</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => updateMonth(true)} style={{ borderWidth: 0.4, borderRadius: 6, padding: 2, borderColor: secondaryColor, justifyContent: 'center', alignItems: 'center' }}>
                <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={primaryColor} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <Polyline points="9 18 15 12 9 6" />
                </Svg>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => updateYear(true)} style={{ borderWidth: 0.4, borderRadius: 6, padding: 2, borderColor: secondaryColor, justifyContent: 'center', alignItems: 'center' }}>
                <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={primaryColor} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <Polyline points="13 17 18 12 13 7" />
                  <Polyline points="6 17 11 12 6 7" />
                </Svg>
              </TouchableOpacity>
            </View>
          </View>

          {showYearPicker && (
             <View style={{position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'white', zIndex: 10, padding: 16, borderRadius: 16}}>
                <Text style={[{ color: primaryColor, marginBottom: 16, textAlign: 'center', fontSize: 18, fontWeight: 'bold' }, headerStyles]}>Select Year</Text>
                <FlatList
                   style={{flex: 1}}
                   data={Array.from({length: 201}, (_, index) => selectedYear - 100 + index)}
                   initialScrollIndex={98}
                   getItemLayout={(_data, index) => (
                     {length: 60, offset: 60 * index, index}
                   )}
                   showsVerticalScrollIndicator={false}
                   keyExtractor={(item) => item.toString()}
                   renderItem={({item: year}) => (
                      <TouchableOpacity style={{height: 50, justifyContent: 'center', alignItems: 'center', backgroundColor: 'transparent', borderRadius: 8, marginVertical: 5, marginHorizontal: 10}} onPress={() => {
                        setSelectedYear(year);
                        setShowYearPicker(false);
                      }}>
                           <Text style={{color:'black', fontSize: 16, fontWeight: year === selectedYear ? 'bold' : 'normal'}}>{year}</Text>
                      </TouchableOpacity>
                   )}
                />
             </View>
          )}
          <View style={{ flexDirection: "row", marginHorizontal: 30 }}>
            {WEEK.map((d: string, i: number) => (
              <Text key={i} style={{ flex: 1, textAlign: "center", color: secondaryColor }}>{d.charAt(0)}</Text>
            ))}
          </View>
          <View style={{ flexDirection: "row", flexWrap: "wrap", marginHorizontal: 30, marginBottom: 16 }}>
            {totalDays.map((day, index) => (
              <TouchableOpacity
                key={index}
                style={{
                  width: `${100 / 7}%`,
                }}
                activeOpacity={0.8}
                onPress={() => selectDate(index)}
              ><View style={{
                  alignItems: "center",
                  borderRadius: 50,
                  overflow: "hidden",
                  width: 35,
                  height: 35,
                  justifyContent: "center",
                  backgroundColor: selected === index ? selectedColor : "transparent", 
                }}>
                <Text style={{ color: selected === index ? selectedTextColor : ((prevMonthCnt <= index && index < currMonthDaysCnt) ? primaryColor : secondaryColor), 
                 }}>
                  {day || ""}
                </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={[{ alignSelf: "flex-end", marginRight: 30, marginBottom: 16, fontWeight: "bold"}, buttonStyle]} onPress={onDateApply}>Apply</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  )
}

export default DatePicker;