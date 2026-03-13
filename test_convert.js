import { convertToModelMessages } from 'ai';

async function test() {
    const messages = [
        {
            parts: [{ type: 'text', text: 'what is current data trend' }],
            id: 'JcK6mX5urcBigu0E',
            role: 'user'
        }
    ];

    try {
        const result = await convertToModelMessages(messages);
        console.log(JSON.stringify(result, null, 2));
    } catch (error) {
        console.error('Error:', error);
    }
}

test();
