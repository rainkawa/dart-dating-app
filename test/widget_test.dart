import 'package:flutter_test/flutter_test.dart';
import 'package:dart_dating/main.dart';

void main() {
  testWidgets('DART app launches successfully', (WidgetTester tester) async {
    await tester.pumpWidget(const DartDatingApp());

    expect(find.text('DART'), findsOneWidget);
    expect(find.text('Keşfet'), findsOneWidget);
    expect(find.text('Beğeniler'), findsOneWidget);
    expect(find.text('Mesajlar'), findsOneWidget);
    expect(find.text('Profil'), findsOneWidget);
  });
}
