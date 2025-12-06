import React, { useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import {
	CopyIcon,
	DownloadIcon,
	EditIcon,
	SettingsIcon,
	ShareIcon,
	StarIcon,
	TrashIcon,
} from 'lucide-react-native';
import {
	Actionsheet,
	ActionsheetBackdrop,
	ActionsheetContent,
	ActionsheetDragIndicator,
	ActionsheetDragIndicatorWrapper,
	ActionsheetIcon,
	ActionsheetItem,
	ActionsheetItemText,
} from '../../components/ui/actionsheet';
import { Button, ButtonText } from '../../components/ui/button';

/**
 * ActionSheet Demo Screen
 * Showcases different ActionSheet patterns and use cases
 */

export default function ActionSheetDemoScreen() {
	const [showBasicSheet, setShowBasicSheet] = useState(false);
	const [showIconSheet, setShowIconSheet] = useState(false);
	const [showDestructiveSheet, setShowDestructiveSheet] = useState(false);
	const [showScrollableSheet, setShowScrollableSheet] = useState(false);

	const handleBasicAction = (action: string) => {
		setShowBasicSheet(false);
		Alert.alert('Action Selected', `You selected: ${action}`);
	};

	const handleIconAction = (action: string) => {
		setShowIconSheet(false);
		Alert.alert('Action Selected', `You selected: ${action}`);
	};

	const handleDestructiveAction = (action: string) => {
		setShowDestructiveSheet(false);
		if (action === 'Delete') {
			Alert.alert(
				'Confirm Delete',
				'Are you sure you want to delete this item?'
			);
		} else {
			Alert.alert('Action Selected', `You selected: ${action}`);
		}
	};

	const handleScrollableAction = (action: string) => {
		setShowScrollableSheet(false);
		Alert.alert('Action Selected', `You selected: ${action}`);
	};

	return (
		<ScrollView className='flex-1 bg-background-0'>
			<View className='space-y-8 p-6'>
				{/* Header */}
				<View>
					<Text className='mb-2 text-3xl font-bold text-typography-900'>
						ActionSheet Components
					</Text>
					<Text className='text-lg text-typography-600'>
						Bottom sheets for contextual actions and menus
					</Text>
				</View>

				{/* Demo Buttons */}
				<View className='space-y-4'>
					<Button onPress={() => setShowBasicSheet(true)}>
						<ButtonText>Show Basic ActionSheet</ButtonText>
					</Button>

					<Button
						variant='outline'
						action='secondary'
						onPress={() => setShowIconSheet(true)}
					>
						<ButtonText>Show ActionSheet with Icons</ButtonText>
					</Button>

					<Button
						action='negative'
						onPress={() => setShowDestructiveSheet(true)}
					>
						<ButtonText>Show Destructive Actions</ButtonText>
					</Button>

					<Button
						variant='outline'
						action='primary'
						onPress={() => setShowScrollableSheet(true)}
					>
						<ButtonText>Show Scrollable ActionSheet</ButtonText>
					</Button>
				</View>

				{/* Basic ActionSheet */}
				<Actionsheet
					isOpen={showBasicSheet}
					onClose={() => setShowBasicSheet(false)}
				>
					<ActionsheetBackdrop />
					<ActionsheetContent>
						<ActionsheetDragIndicatorWrapper>
							<ActionsheetDragIndicator />
						</ActionsheetDragIndicatorWrapper>

						<ActionsheetItem onPress={() => handleBasicAction('Option 1')}>
							<ActionsheetItemText>Option 1</ActionsheetItemText>
						</ActionsheetItem>

						<ActionsheetItem onPress={() => handleBasicAction('Option 2')}>
							<ActionsheetItemText>Option 2</ActionsheetItemText>
						</ActionsheetItem>

						<ActionsheetItem onPress={() => handleBasicAction('Option 3')}>
							<ActionsheetItemText>Option 3</ActionsheetItemText>
						</ActionsheetItem>

						<ActionsheetItem onPress={() => setShowBasicSheet(false)}>
							<ActionsheetItemText>Cancel</ActionsheetItemText>
						</ActionsheetItem>
					</ActionsheetContent>
				</Actionsheet>

				{/* ActionSheet with Icons */}
				<Actionsheet
					isOpen={showIconSheet}
					onClose={() => setShowIconSheet(false)}
				>
					<ActionsheetBackdrop />
					<ActionsheetContent>
						<ActionsheetDragIndicatorWrapper>
							<ActionsheetDragIndicator />
						</ActionsheetDragIndicatorWrapper>

						<ActionsheetItem onPress={() => handleIconAction('Share')}>
							<ActionsheetIcon as={ShareIcon} />
							<ActionsheetItemText>Share</ActionsheetItemText>
						</ActionsheetItem>

						<ActionsheetItem onPress={() => handleIconAction('Edit')}>
							<ActionsheetIcon as={EditIcon} />
							<ActionsheetItemText>Edit</ActionsheetItemText>
						</ActionsheetItem>

						<ActionsheetItem onPress={() => handleIconAction('Copy')}>
							<ActionsheetIcon as={CopyIcon} />
							<ActionsheetItemText>Copy</ActionsheetItemText>
						</ActionsheetItem>

						<ActionsheetItem onPress={() => handleIconAction('Download')}>
							<ActionsheetIcon as={DownloadIcon} />
							<ActionsheetItemText>Download</ActionsheetItemText>
						</ActionsheetItem>

						<ActionsheetItem onPress={() => setShowIconSheet(false)}>
							<ActionsheetItemText>Cancel</ActionsheetItemText>
						</ActionsheetItem>
					</ActionsheetContent>
				</Actionsheet>

				{/* Destructive ActionSheet */}
				<Actionsheet
					isOpen={showDestructiveSheet}
					onClose={() => setShowDestructiveSheet(false)}
				>
					<ActionsheetBackdrop />
					<ActionsheetContent>
						<ActionsheetDragIndicatorWrapper>
							<ActionsheetDragIndicator />
						</ActionsheetDragIndicatorWrapper>

						<ActionsheetItem onPress={() => handleDestructiveAction('Edit')}>
							<ActionsheetIcon as={EditIcon} />
							<ActionsheetItemText>Edit Item</ActionsheetItemText>
						</ActionsheetItem>

						<ActionsheetItem onPress={() => handleDestructiveAction('Share')}>
							<ActionsheetIcon as={ShareIcon} />
							<ActionsheetItemText>Share Item</ActionsheetItemText>
						</ActionsheetItem>

						{/* Destructive action */}
						<ActionsheetItem
							onPress={() => handleDestructiveAction('Delete')}
							className='data-[hover=true]:bg-error-50'
						>
							<ActionsheetIcon as={TrashIcon} className='text-error-600' />
							<ActionsheetItemText className='text-error-600'>
								Delete Item
							</ActionsheetItemText>
						</ActionsheetItem>

						<ActionsheetItem onPress={() => setShowDestructiveSheet(false)}>
							<ActionsheetItemText>Cancel</ActionsheetItemText>
						</ActionsheetItem>
					</ActionsheetContent>
				</Actionsheet>

				{/* Scrollable ActionSheet */}
				<Actionsheet
					isOpen={showScrollableSheet}
					onClose={() => setShowScrollableSheet(false)}
				>
					<ActionsheetBackdrop />
					<ActionsheetContent>
						<ActionsheetDragIndicatorWrapper>
							<ActionsheetDragIndicator />
						</ActionsheetDragIndicatorWrapper>

						<View className='border-border-300 w-full border-b p-4'>
							<Text className='text-center text-lg font-semibold text-typography-900'>
								Choose an Action
							</Text>
							<Text className='mt-1 text-center text-sm text-typography-600'>
								Select from the options below
							</Text>
						</View>

						<ActionsheetItem onPress={() => handleScrollableAction('Share')}>
							<ActionsheetIcon as={ShareIcon} />
							<ActionsheetItemText>Share with Friends</ActionsheetItemText>
						</ActionsheetItem>

						<ActionsheetItem onPress={() => handleScrollableAction('Edit')}>
							<ActionsheetIcon as={EditIcon} />
							<ActionsheetItemText>Edit Content</ActionsheetItemText>
						</ActionsheetItem>

						<ActionsheetItem onPress={() => handleScrollableAction('Copy')}>
							<ActionsheetIcon as={CopyIcon} />
							<ActionsheetItemText>Copy to Clipboard</ActionsheetItemText>
						</ActionsheetItem>

						<ActionsheetItem onPress={() => handleScrollableAction('Download')}>
							<ActionsheetIcon as={DownloadIcon} />
							<ActionsheetItemText>Download File</ActionsheetItemText>
						</ActionsheetItem>

						<ActionsheetItem onPress={() => handleScrollableAction('Favorite')}>
							<ActionsheetIcon as={StarIcon} />
							<ActionsheetItemText>Add to Favorites</ActionsheetItemText>
						</ActionsheetItem>

						<ActionsheetItem onPress={() => handleScrollableAction('Settings')}>
							<ActionsheetIcon as={SettingsIcon} />
							<ActionsheetItemText>Open Settings</ActionsheetItemText>
						</ActionsheetItem>

						<ActionsheetItem
							onPress={() => setShowScrollableSheet(false)}
							className='border-border-300 mt-2 border-t'
						>
							<ActionsheetItemText className='font-semibold'>
								Cancel
							</ActionsheetItemText>
						</ActionsheetItem>
					</ActionsheetContent>
				</Actionsheet>

				{/* Usage Examples */}
				<View className='space-y-6'>
					<View>
						<Text className='mb-4 text-xl font-semibold text-typography-900'>
							Common Use Cases
						</Text>
						<View className='space-y-3'>
							<View className='border-border-200 rounded-lg border bg-background-50 p-4'>
								<Text className='mb-1 font-medium text-typography-800'>
									Share Actions
								</Text>
								<Text className='text-sm text-typography-600'>
									Use for sharing content across different platforms and apps
								</Text>
							</View>

							<View className='border-border-200 rounded-lg border bg-background-50 p-4'>
								<Text className='mb-1 font-medium text-typography-800'>
									Context Menus
								</Text>
								<Text className='text-sm text-typography-600'>
									Perfect for item-specific actions like edit, delete, copy
								</Text>
							</View>

							<View className='border-border-200 rounded-lg border bg-background-50 p-4'>
								<Text className='mb-1 font-medium text-typography-800'>
									Settings & Options
								</Text>
								<Text className='text-sm text-typography-600'>
									Great for presenting multiple configuration options
								</Text>
							</View>
						</View>
					</View>
				</View>

				{/* Usage Notes */}
				<View className='mt-8 rounded-xl border border-purple-200 bg-purple-50 p-4'>
					<Text className='mb-2 text-lg font-semibold text-purple-800'>
						🎨 Design Guidelines
					</Text>
					<Text className='text-purple-700'>
						• Keep action lists concise (5-7 items max){'\n'}• Group related
						actions together{'\n'}• Use destructive styling for dangerous
						actions{'\n'}• Always provide a Cancel option{'\n'}• Consider using
						icons for better visual hierarchy{'\n'}• Test on different screen
						sizes
					</Text>
				</View>
			</View>
		</ScrollView>
	);
}
